'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { extractFunction } = require('./helpers/extract-fn');
const { SRC } = require('./helpers/gdpr-context');

/**
 * HubSpot against the real allScripts lists and the generated blocking patterns: blocked until
 * consent, and loaded before consent only when settings.legalBasis lists it.
 */
const between = (src, start, end) => { const i = src.indexOf(start); return src.slice(i, src.indexOf(end, i) + end.length); };
const ALL_SCRIPTS = between(SRC, 'let allScripts = window.allScripts = [', '/* @uc-allScripts:end */')
    .replace('let allScripts = window.allScripts = ', 'var allScripts = window.allScripts = ');
const PATTERN_SOURCES = fs.readFileSync(path.join(__dirname, '../../dev/uc-not-required-patterns.dev.js'), 'utf8');

const FN_NAMES = [
    'intaNotRequiredPatternKey', 'intaBuildNotRequiredRegexp',
    'intaLegalBasisObjections', 'intaLegalBasisServices', 'intaLegalBasisObjectable',
    'intaLegalBasisAllowedRegexp', 'intaLegalBasisObjects', 'intaLegalBasisAllows', 'intaExemptLegalBasisServices',
    'intaPatternToRegExp', 'intaGetCompiledScriptPatterns', 'intaClassifyScriptContent', 'intaScriptCategoryConsented',
    'getConsentTypeForUrl', 'hasConsent', 'isAllowed',
    'intaNormalizeHostname', 'intaDeriveSiteRootFromHostname', 'intaGetSiteRootCandidates', 'intaIsHostUnderSiteRoot', 'intaIsSameSiteHost',
];

function createContext({ services = [], consents = {}, cookie = '', precomputed = true } = {}) {
    const ctx = {
        INTA: { settings: { legalBasis: { services } } },
        document: { cookie },
        location: { protocol: 'https:', origin: 'https://www.example.com', hostname: 'www.example.com' },
        intaCookieConsents: consents,
        URL, RegExp, String, Array, Object, Boolean,
    };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(
        ALL_SCRIPTS + '\n'
        + (precomputed ? PATTERN_SOURCES : '') + '\n'
        + 'var intaLegalBasisAllowed, intaLegalBasisObjected, notRequired, __intaCompiledScriptPatterns = null, __intaPatternRegExpCache = {};\n'
        + 'var INTA_LEGAL_BASIS_OBJECTIONS_COOKIE = "inta_li_objections"; var ALLOWLIST = [location.origin];\n'
        + 'function intaUsSaleOptedOut() { return false; }\n'
        + FN_NAMES.map((n) => extractFunction(SRC, n)).join('\n\n')
        + '\nintaBuildNotRequiredRegexp();',
        ctx
    );
    return ctx;
}

const forms = { id: 'hubspot-forms', name: 'HubSpot Forms', purpose: 'functional', basis: 'legitimate_interest', match: ['hsforms\\.(?:net|com)'] };
const EMBED = 'https://js.hsforms.net/forms/embed/v2.js';
const SUBMIT = 'https://forms.hsforms.com/submissions/v3/integration/submit/1/abc';
const TRACKING = 'https://js.hs-scripts.com/123.js';
const CHAT = 'https://js.usemessages.com/conversations-embed.js';

/** Would a script with this src load: the script guard, the observer, and fetch/XHR. */
function loads(ctx, url) {
    const category = ctx.intaClassifyScriptContent(url);
    const guard = !category || ctx.intaScriptCategoryConsented(category);
    const observer = !ctx.notRequired.test(url);
    const request = ctx.isAllowed(url) || ctx.hasConsent(ctx.getConsentTypeForUrl(url));
    return { guard, observer, request };
}
const yes = { guard: true, observer: true, request: true };
const no = { guard: false, observer: false, request: false };

describe.each([true, false])('HubSpot (precomputed patterns: %s)', (precomputed) => {
    test('everything HubSpot is blocked without consent or a legal basis', () => {
        const ctx = createContext({ precomputed });
        for (const url of [EMBED, SUBMIT, TRACKING, CHAT]) expect([url, loads(ctx, url)]).toEqual([url, no]);
    });

    test('Forms load with functional consent; tracking and chat need marketing', () => {
        const functional = createContext({ precomputed, consents: { functionalCookies: 'checked' } });
        expect(loads(functional, EMBED)).toEqual(yes);
        expect(loads(functional, TRACKING)).toEqual(no);
        const marketing = createContext({ precomputed, consents: { advertisementCookies: 'checked' } });
        expect(loads(marketing, TRACKING)).toEqual(yes);
        expect(loads(marketing, CHAT)).toEqual(yes);
        expect(loads(marketing, EMBED)).toEqual(no);
    });

    test('Forms under a legitimate interest load before consent; the rest of HubSpot does not', () => {
        const ctx = createContext({ precomputed, services: [forms] });
        expect(loads(ctx, EMBED)).toEqual(yes);
        expect(loads(ctx, SUBMIT)).toEqual(yes);
        expect(loads(ctx, TRACKING)).toEqual(no);
        expect(loads(ctx, CHAT)).toEqual(no);
    });

    test('Forms are blocked again once the visitor objects, whatever they consented to', () => {
        const all = { functionalCookies: 'checked', staticsticCookies: 'checked', advertisementCookies: 'checked' };
        const ctx = createContext({ precomputed, services: [forms], consents: all, cookie: 'inta_li_objections=hubspot-forms' });
        expect(loads(ctx, EMBED)).toEqual(no);
    });

    test('Forms on consent, or with device access, wait for consent', () => {
        expect(loads(createContext({ precomputed, services: [{ ...forms, basis: 'consent' }] }), EMBED)).toEqual(no);
        expect(loads(createContext({ precomputed, services: [{ ...forms, deviceAccess: true }] }), EMBED)).toEqual(no);
    });
});
