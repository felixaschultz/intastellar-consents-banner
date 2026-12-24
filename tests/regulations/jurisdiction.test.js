'use strict';
const vm = require('vm');
const { extractFunction } = require('./helpers/extract-fn');
const { SRC } = require('./helpers/gdpr-context');

const between = (src, start, end) => { const i = src.indexOf(start); return src.slice(i, src.indexOf(end, i) + end.length); };
const FN_NAMES = ['intaVisitorLegalFramework', 'intaJurisdictionDecision', 'intaHasStoredConsentChoice', 'intaApplyJurisdictionSignals', 'intaApplyJurisdiction', 'intaApplyFetchedJurisdiction'];

/** The banner's jurisdiction code for a visitor at `geo`, with blocking and tags stubbed. */
function createContext({ geo, cookie = '', gpcOptOut = false } = {}) {
    const ctx = {
        INTA: { settings: {} },
        _intaGeo: geo,
        document: { cookie },
        RegExp, Boolean, String, JSON, decodeURIComponent,
        calls: { gtag: [], rebuilt: 0, released: 0 },
        notRequired: /x/,
    };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(
        'var intaCookieConsents = null;\n'
        + between(SRC, 'var INTA_EEA', '];') + '\n'
        + between(SRC, 'var INTA_JURISDICTION_AUTO_TYPES', '};') + '\n'
        + FN_NAMES.map((n) => extractFunction(SRC, n)).join('\n')
        + '\nfunction gtag() { window.calls.gtag.push([].slice.call(arguments)); }'
        + '\nfunction intaBuildNotRequiredRegexp() { window.calls.rebuilt++; }'
        + '\nfunction processExistingScripts() { window.calls.released++; }'
        + `\nfunction intaUsSaleOptedOut() { return ${gpcOptOut}; }`,
        ctx
    );
    return ctx;
}

const managed = (frameworks) => ({ mode: 'managed', frameworks });

describe('jurisdiction configuration', () => {
    test('what each setting means for a visitor', () => {
        const d = createContext().intaJurisdictionDecision;
        const j = managed({ GDPR: { enabled: true, bannerType: 'auto' }, CCPA: { enabled: true, bannerType: 'auto' }, LGPD: { enabled: true, bannerType: 'notice-only' }, POPIA: { enabled: false, bannerType: 'opt-in' } });
        expect(d({ mode: 'auto' }, 'GDPR', true)).toBeNull();
        expect(d(j, 'GDPR', false)).toBeNull();
        expect(d(j, 'GDPR', true)).toMatchObject({ type: 'opt-in', showBanner: true, runBeforeChoice: false });
        expect(d(j, 'CCPA', true)).toMatchObject({ type: 'opt-out', showBanner: true, runBeforeChoice: true });
        expect(d(j, 'LGPD', true)).toMatchObject({ type: 'notice-only', showBanner: true, runBeforeChoice: true });
        expect(d(j, 'POPIA', true)).toMatchObject({ type: 'none', showBanner: false, runBeforeChoice: true });
        expect(d(j, null, true)).toMatchObject({ showBanner: false, runBeforeChoice: true });
        expect(d(managed({ GDPR: { enabled: true, bannerType: 'opt-out' } }), 'GDPR', true).type).toBe('opt-out');
    });

    test('auto mode and an unknown location change nothing', () => {
        const ctx = createContext({ geo: { country: 'US', region_code: 'CA' } });
        expect(ctx.intaApplyFetchedJurisdiction({ mode: 'auto' })).toBe(false);
        expect(ctx.intaCookieConsents).toBeNull();
        const noGeo = createContext();
        expect(noGeo.intaApplyFetchedJurisdiction(managed({ CCPA: { enabled: true, bannerType: 'auto' } }))).toBe(false);
        expect(noGeo.__intaJurisdiction).toBeNull();
    });

    test('an opt-out region runs everything until the visitor says no, without storing a consent', () => {
        const ctx = createContext({ geo: { country: 'US', region_code: 'CA' } });
        expect(ctx.intaApplyFetchedJurisdiction(managed({ CCPA: { enabled: true, bannerType: 'auto' } }))).toBe(true);
        expect(ctx.intaCookieConsents).toMatchObject({ functionalCookies: 'checked', staticsticCookies: 'checked', advertisementCookies: 'checked', jurisdictionDefault: true });
        expect(ctx.calls.rebuilt).toBe(1);
        expect(ctx.calls.released).toBe(1);
        expect(ctx.calls.gtag[0][2].ad_storage).toBe('granted');
        expect(ctx.document.cookie).toBe('', 'nothing stored');
        expect(ctx.intaApplyJurisdiction()).toBe(false, 'only once');
    });

    test('a US opt-out (GPC) keeps marketing off in an opt-out region', () => {
        const ctx = createContext({ geo: { country: 'US', region_code: 'CA' }, gpcOptOut: true });
        ctx.intaApplyFetchedJurisdiction(managed({ CCPA: { enabled: true, bannerType: 'opt-out' } }));
        expect(ctx.intaCookieConsents.advertisementCookies).toBe(false);
        expect(ctx.calls.gtag[0][2].ad_storage).toBe('denied');
    });

    test('a choice the visitor made always wins', () => {
        const ctx = createContext({ geo: { country: 'US', region_code: 'CA' }, cookie: 'IntastellarConsentSolution=__inta.1.abc' });
        expect(ctx.intaApplyFetchedJurisdiction(managed({ CCPA: { enabled: true, bannerType: 'opt-out' } }))).toBe(false);
        expect(ctx.intaCookieConsents).toBeNull();
    });

    test('an opt-in region holds scripts as before; a region not enabled gets no banner', () => {
        const eu = createContext({ geo: { country: 'DE' } });
        expect(eu.intaApplyFetchedJurisdiction(managed({ GDPR: { enabled: true, bannerType: 'auto' } }))).toBe(false);
        expect(eu.intaCookieConsents).toBeNull();
        expect(eu.__intaJurisdiction.showBanner).toBe(true);
        const off = createContext({ geo: { country: 'DE' } });
        expect(off.intaApplyFetchedJurisdiction(managed({ GDPR: { enabled: false, bannerType: 'auto' } }))).toBe(true);
        expect(off.__intaJurisdiction.showBanner).toBe(false);
        const elsewhere = createContext({ geo: { country: 'JP' } });
        elsewhere.intaApplyFetchedJurisdiction(managed({ GDPR: { enabled: true, bannerType: 'auto' } }));
        expect(elsewhere.__intaJurisdiction.showBanner).toBe(false);
    });
});
