'use strict';
const vm = require('vm');
const { extractFunction } = require('./helpers/extract-fn');
const { SRC } = require('./helpers/gdpr-context');

const FN_NAMES = [
    'intaLegalBasisObjects',
    'intaClassifyScriptContent',
    'intaScriptCategoryConsented',
    'intaLegalBasisObjections',
    'intaLegalBasisServices',
    'intaLegalBasisObjectable',
    'intaLegalBasisAllowedRegexp',
    'intaLegalBasisAllows',
    'intaExemptLegalBasisServices',
    'intaSetLegalBasisObjection',
];

/** The blocking RegExp under test always blocks every HubSpot host, like the real allScripts. */
function createContext(services, cookie = '') {
    const ctx = {
        INTA: { settings: { legalBasis: { services } } },
        document: { cookie },
        location: { protocol: 'https:' },
        RegExp,
    };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(
        'var INTA_LEGAL_BASIS_OBJECTIONS_COOKIE = "inta_li_objections"; var intaLegalBasisAllowed; var intaLegalBasisObjected;\n'
        + 'function intaGetCompiledScriptPatterns() { return [{ type: "marketing", regexes: [/hubspot|hsforms|hs-scripts/i] }]; }\n'
        + FN_NAMES.map((name) => extractFunction(SRC, name)).join('\n\n')
        + '\nfunction intaBuildNotRequiredRegexp() { window.notRequired = intaExemptLegalBasisServices(/hubspot|hsforms|hs-scripts/i); }'
        + '\nintaBuildNotRequiredRegexp();',
        ctx
    );
    return ctx;
}

const forms = { id: 'hubspot-forms', name: 'HubSpot Forms', purpose: 'functional', basis: 'legitimate_interest', match: ['hsforms\\.net'] };

describe('legal basis services', () => {
    test('a legitimate interest service is not blocked before consent', () => {
        const ctx = createContext([forms]);
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(false);
        expect(ctx.notRequired.test('https://js.hs-scripts.com/123.js')).toBe(true);
        expect(ctx.intaLegalBasisAllows('https://js.hsforms.net/forms/v2.js')).toBe(true);
    });

    test('a service that accesses the device stays blocked whatever its basis', () => {
        const ctx = createContext([{ ...forms, deviceAccess: true }]);
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(true);
    });

    test('a service on consent stays blocked', () => {
        const ctx = createContext([{ ...forms, basis: 'consent' }]);
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(true);
    });

    test('an objection from an earlier visit blocks the service', () => {
        const ctx = createContext([forms], 'inta_li_objections=hubspot-forms');
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(true);
    });

    test('a contract service ignores an objection', () => {
        const ctx = createContext([{ ...forms, basis: 'contract' }], 'inta_li_objections=hubspot-forms');
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(false);
    });

    test('objecting writes the cookie and blocks from then on', () => {
        const ctx = createContext([forms]);
        ctx.intaSetLegalBasisObjection('hubspot-forms', true);
        expect(ctx.document.cookie).toMatch(/^inta_li_objections=hubspot-forms;.*Secure/);
        ctx.document.cookie = 'inta_li_objections=hubspot-forms';
        ctx.intaBuildNotRequiredRegexp();
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(true);
    });

    test('an invalid pattern is skipped instead of breaking blocking', () => {
        const ctx = createContext([{ ...forms, match: ['(', 'hsforms\\.net'] }]);
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(false);
        expect(ctx.notRequired.test('https://js.hs-scripts.com/123.js')).toBe(true);
    });

    test('no services leaves the blocking RegExp untouched', () => {
        const ctx = createContext(undefined);
        expect(Object.prototype.hasOwnProperty.call(ctx.notRequired, 'test')).toBe(false);
    });
});

/** A context with the fetch-and-release code, a fake fetch and a record of releases. */
function createFetchContext(configServices, answer) {
    const ctx = {
        INTA: { settings: { rootDomain: 'www.asasoftware.aero', legalBasis: configServices ? { services: configServices } : undefined } },
        document: { cookie: '' },
        location: { protocol: 'https:', hostname: 'www.asasoftware.aero' },
        RegExp, JSON, Array, String, encodeURIComponent,
        requests: [],
        releases: 0,
    };
    ctx.window = ctx;
    ctx.fetch = (url, options) => {
        ctx.requests.push({ url, options });
        return answer instanceof Error ? Promise.reject(answer)
            : Promise.resolve({ ok: answer !== null, json: () => Promise.resolve(answer) });
    };
    vm.createContext(ctx);
    vm.runInContext(
        'var INTA_LEGAL_BASIS_OBJECTIONS_COOKIE = "inta_li_objections"; var intaLegalBasisAllowed;\n'
        + 'var INTA_LEGAL_BASIS_URL = "https://apis.intastellarsolutions.com/analytics/settings/banner-legal-basis?v=1&domain=";\n'
        + [...FN_NAMES, 'intaApplyFetchedLegalBasis', 'intaFetchLegalBasis', 'intaPurposeLegalBasis'].map((name) => extractFunction(SRC, name)).join('\n\n')
        + '\nfunction intaBuildNotRequiredRegexp() { window.notRequired = intaExemptLegalBasisServices(/hubspot|hsforms|hs-scripts|usemessages/i); }'
        + '\nintaBuildNotRequiredRegexp();',
        ctx
    );
    return ctx;
}
const flush = () => new Promise((resolve) => setImmediate(resolve));
const chat = { id: 'hubspot-chat', name: 'HubSpot Chat', purpose: 'functional', basis: 'legitimate_interest', match: ['usemessages\\.com'] };

describe('legal basis services fetched on page load', () => {
    test('asks for the site root domain, without cookies', () => {
        const ctx = createFetchContext(undefined, { legalBasis: { services: [] } });
        ctx.intaFetchLegalBasis();
        expect(ctx.requests).toHaveLength(1);
        expect(ctx.requests[0].url).toBe('https://apis.intastellarsolutions.com/analytics/settings/banner-legal-basis?v=1&domain=asasoftware.aero');
        expect(ctx.requests[0].options.credentials).toBe('omit');
    });

    test('held until the answer arrives, then released by uc-core.js', async () => {
        const ctx = createFetchContext(undefined, { legalBasis: { services: [forms, chat] } });
        // Before the answer: blocked as config.js says (it has no list)
        expect(ctx.notRequired.test('https://js-eu1.usemessages.com/x.js')).toBe(true);
        ctx.intaFetchLegalBasis();
        await flush();
        expect(ctx.notRequired.test('https://js-eu1.usemessages.com/x.js')).toBe(false);
        expect(ctx.intaLegalBasisAllows('https://js.hsforms.net/forms/v2.js')).toBe(true);
        // Ads and tracking stay blocked
        expect(ctx.notRequired.test('https://js.hs-scripts.com/123.js')).toBe(true);
        // uc-core.js isn't there yet, so it releases the held scripts when it arrives
        expect(ctx.__intaLegalBasisReleasePending).toBe(true);
    });

    test('releases held scripts straight away once uc-core.js is loaded', async () => {
        const ctx = createFetchContext(undefined, { legalBasis: { services: [chat] } });
        vm.runInContext('function processExistingScripts() { window.releases++; }', ctx);
        ctx.intaFetchLegalBasis();
        await flush();
        expect(ctx.releases).toBe(1);
        expect(ctx.__intaLegalBasisReleasePending).toBeUndefined();
    });

    test('the same list as config.js changes nothing and releases nothing', async () => {
        const ctx = createFetchContext([forms], { legalBasis: { services: [forms] } });
        vm.runInContext('function processExistingScripts() { window.releases++; }', ctx);
        ctx.intaFetchLegalBasis();
        await flush();
        expect(ctx.releases).toBe(0);
    });

    test('a service removed since config.js was written is blocked from then on', async () => {
        const ctx = createFetchContext([forms], { legalBasis: { services: [] } });
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(false);
        ctx.intaFetchLegalBasis();
        await flush();
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(true);
    });

    test('the platform rules still apply: device access and objections', async () => {
        const ctx = createFetchContext(undefined, { legalBasis: { services: [{ ...chat, deviceAccess: true }, forms] } });
        ctx.document.cookie = 'inta_li_objections=hubspot-forms';
        ctx.intaFetchLegalBasis();
        await flush();
        expect(ctx.notRequired.test('https://js-eu1.usemessages.com/x.js')).toBe(true);
        expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(true);
    });

    test('a failed request or an error answer keeps config.js\'s list', async () => {
        for (const answer of [new Error('offline'), null, { error: 'x' }]) {
            const ctx = createFetchContext([forms], answer);
            ctx.intaFetchLegalBasis();
            await flush();
            expect(ctx.notRequired.test('https://js.hsforms.net/forms/v2.js')).toBe(false);
            expect(ctx.INTA.settings.legalBasis.services).toEqual([forms]);
        }
    });

    test('settings.legalBasisFetch = false turns it off', () => {
        const ctx = createFetchContext(undefined, { legalBasis: { services: [chat] } });
        ctx.INTA.settings.legalBasisFetch = false;
        ctx.intaFetchLegalBasis();
        expect(ctx.requests).toHaveLength(0);
    });

    test('the purpose table is kept and readable, and changes no blocking', async () => {
        const purposes = { GDPR: { analytics: 'legitimate_interest', marketing: 'consent' } };
        const ctx = createFetchContext([forms], { legalBasis: { services: [forms], purposes } });
        vm.runInContext('function processExistingScripts() { window.releases++; }', ctx);
        ctx.intaFetchLegalBasis();
        await flush();
        expect(ctx.releases).toBe(0);
        expect(ctx.intaPurposeLegalBasis('analytics', 'gdpr')).toBe('legitimate_interest');
        expect(ctx.intaPurposeLegalBasis('analytics', 'CCPA')).toBeNull();
        // Analytics scripts stay blocked until consent whatever the table says
        expect(ctx.notRequired.test('https://js.hs-scripts.com/123.js')).toBe(true);
    });

    test('an objected service is blocked by its own hosts, even when no category lists it', () => {
        const chat = { id: 'chat', name: 'Chat', purpose: 'functional', basis: 'legitimate_interest', match: ['usemessages\\.com'] };
        const allowed = createContext([chat]);
        expect(allowed.notRequired.test('https://js.usemessages.com/embed.js')).toBe(false);
        const objected = createContext([chat], 'inta_li_objections=chat');
        expect(objected.notRequired.test('https://js.usemessages.com/embed.js')).toBe(true);
        expect(objected.intaClassifyScriptContent('https://js.usemessages.com/embed.js')).toBe('legal_basis_objected');
        objected.intaCookieConsents = { functionalCookies: 'checked', staticsticCookies: 'checked', advertisementCookies: 'checked' };
        expect(objected.intaScriptCategoryConsented('legal_basis_objected')).toBe(false);
        expect(objected.intaLegalBasisObjects('https://example.com/app.js')).toBe(false);
    });

    test('withdrawing an objection lets the service run again', () => {
        const chat = { id: 'chat', name: 'Chat', purpose: 'functional', basis: 'legitimate_interest', match: ['usemessages\\.com'] };
        const ctx = createContext([chat], 'inta_li_objections=chat');
        ctx.intaSetLegalBasisObjection('chat', false);
        expect(ctx.notRequired.test('https://js.usemessages.com/embed.js')).toBe(false);
    });
});
