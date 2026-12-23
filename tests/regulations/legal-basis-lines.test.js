'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { extractFunction } = require('./helpers/extract-fn');
const { SRC } = require('./helpers/gdpr-context');

const LOADER = fs.readFileSync(path.join(__dirname, '../../dev/cb-locale-loader.dev.js'), 'utf8');
const between = (src, start, end) => { const i = src.indexOf(start); return src.slice(i, src.indexOf(end, i) + end.length); };

/** The visitor's legal basis line per category, from gdpr.dev.js (framework, table) and the locale loader (words). */
function createContext({ purposes, geo, lang = 'en', payload } = {}) {
    const lines = [];
    const ctx = {
        INTA: { settings: { legalBasis: { services: [], purposes } } },
        _intaGeo: geo,
        __intaCmpLocalePayload: payload,
        document: {
            documentElement: { getAttribute: () => lang },
            querySelectorAll: () => lines,
        },
        String,
    };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(
        between(SRC, 'var INTA_EEA', '];') + '\n'
        + ['intaPurposeLegalBasis', 'intaVisitorLegalFramework'].map((n) => extractFunction(SRC, n)).join('\n')
        + '\nwindow.intaPurposeLegalBasis = intaPurposeLegalBasis; window.intaVisitorLegalFramework = intaVisitorLegalFramework;\n'
        + between(LOADER, 'var INTA_LEGAL_BASIS_WORDS', '\n    };') + '\n'
        + ['intaEscapeHtml', 'intaLegalBasisWords', 'intaLegalBasisLineText', 'intaRenderLegalBasisLines', 'intaLegalBasisLineHtml'].map((n) => extractFunction(LOADER, n)).join('\n')
        + '\nwindow.intaLegalBasisLineText = intaLegalBasisLineText;',
        ctx
    );
    ctx.lines = lines;
    return ctx;
}

const purposes = { GDPR: { analytics: 'legitimate_interest', marketing: 'consent' }, CCPA: { marketing: 'opt_out' } };

describe('legal basis per category', () => {
    test('the visitor\'s regulation picks the row, as collect.php records it', () => {
        const at = (country, region_code) => createContext({ geo: { country, region_code } }).intaVisitorLegalFramework();
        expect(at('DK')).toBe('GDPR');
        expect(at('GB')).toBe('GDPR');
        expect(at('CH')).toBe('GDPR');
        expect(at('US', 'CA')).toBe('CCPA');
        expect(at('US', 'NY')).toBeNull();
        expect(at('CA', 'QC')).toBe('LAW25');
        expect(at('BR')).toBe('LGPD');
        expect(createContext({}).intaVisitorLegalFramework()).toBeNull();
    });

    test('the line says the basis, and that legitimate interest can be objected to', () => {
        const ctx = createContext({ purposes, geo: { country: 'DK' } });
        expect(ctx.intaLegalBasisLineText('analytics')).toBe('Legal basis: Legitimate interests. You can object by switching it off.');
        expect(ctx.intaLegalBasisLineText('marketing')).toBe('Legal basis: Consent.');
        expect(ctx.intaLegalBasisLineText('functional')).toBe('');
    });

    test('in the visitor\'s language, with English for a basis it lacks', () => {
        const ctx = createContext({ purposes, geo: { country: 'DK' }, payload: { slug: 'da', categories: {} } });
        expect(ctx.intaLegalBasisLineText('analytics')).toBe('Retsgrundlag: Legitim interesse. Du kan gøre indsigelse ved at slå det fra.');
        const us = createContext({ purposes, geo: { country: 'US', region_code: 'CA' }, payload: { slug: 'da', categories: {} } });
        expect(us.intaLegalBasisLineText('marketing')).toBe('Retsgrundlag: You can opt out.');
    });

    test('nothing is shown without a table or before the location is known', () => {
        expect(createContext({ geo: { country: 'DK' } }).intaLegalBasisLineText('analytics')).toBe('');
        const ctx = createContext({ purposes });
        expect(ctx.intaLegalBasisLineHtml('analytics')).toBe('<p class="intaLegalBasisLine" data-inta-purpose="analytics" style="display:none;"></p>');
    });

    test('the lines fill in when the location arrives', () => {
        const ctx = createContext({ purposes });
        const line = { getAttribute: () => 'analytics', textContent: '', style: { display: 'none' } };
        ctx.lines.push(line);
        ctx._intaGeo = { country: 'DE' };
        ctx.intaRenderLegalBasisLines();
        expect(line.textContent).toMatch(/^Legal basis: Legitimate interests/);
        expect(line.style.display).toBe('');
    });
});
