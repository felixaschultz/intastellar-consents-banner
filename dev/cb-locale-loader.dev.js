/**
 * CMP locale loader + generic banner UI builder (one template, per-locale data files).
 * Locale scripts set `window.__intaCmpLocalePayload` before cb.js runs when preloaded from uc.js.
 */
(function () {
    var LOCALE_SLUG_MAP = {
        danish: "da", da: "da", "da-dk": "da",
        english: "en", en: "en", "en-us": "en", "en-gb": "en",
        german: "de", de: "de", "de-de": "de",
        spanish: "es", es: "es", "es-es": "es",
        french: "fr", fr: "fr", "fr-fr": "fr",
        swedish: "sv", sv: "sv", "sv-se": "sv",
        norwegian: "no", no: "no", "no-no": "no",
        dutch: "nl", nl: "nl", "nl-nl": "nl",
        italian: "it", it: "it", "it-it": "it",
        finnish: "fi", fi: "fi", "fi-fi": "fi",
        russian: "ru", ru: "ru", "ru-ru": "ru",
        polish: "pl", pl: "pl", "pl-pl": "pl",
        portuguese: "pt", pt: "pt", "pt-pt": "pt",
        chinese: "zh", zh: "zh", "zh-cn": "zh",
        japanese: "ja", ja: "ja", "ja-jp": "ja",
        korean: "ko", ko: "ko", "ko-kr": "ko",
        turkish: "tr", tr: "tr", "tr-tr": "tr",
        czech: "cs", cs: "cs", "cs-cz": "cs",
        hungarian: "hu", hu: "hu", "hu-hu": "hu",
        greek: "el", el: "el", "el-gr": "el",
        arabic: "ar", ar: "ar", "ar-sa": "ar",
        hindi: "hi", hi: "hi", "hi-in": "hi",
        thai: "th", th: "th", "th-th": "th",
        afrikaans: "af", af: "af", "af-za": "af",
        bulgarian: "bg", bg: "bg", "bg-bg": "bg",
        romanian: "ro", ro: "ro", "ro-ro": "ro",
        hebrew: "he", he: "he", "he-il": "he",
        ukrainian: "uk", uk: "uk", "uk-ua": "uk",
        estonian: "et", et: "et", "et-ee": "et",
        vietnamese: "vi", vi: "vi", "vi-vn": "vi",
        indonesian: "id", id: "id", "id-id": "id",
        malay: "ms", ms: "ms", "ms-my": "ms",
        filipino: "tl", tl: "tl", "tl-ph": "tl",
        slovak: "sk", sk: "sk", "sk-sk": "sk",
        croatian: "hr", hr: "hr", "hr-hr": "hr",
        slovenian: "sl", sl: "sl", "sl-si": "sl",
        lithuanian: "lt", lt: "lt", "lt-lt": "lt",
        latvian: "lv", lv: "lv", "lv-lv": "lv",
        irish: "ga", ga: "ga", "ga-ie": "ga",
        maltese: "mt", mt: "mt", "mt-mt": "mt",
        icelandic: "is", is: "is", "is-is": "is",
        serbian: "sr", sr: "sr", "sr-rs": "sr",
        persian: "fa", fa: "fa", "fa-ir": "fa",
        urdu: "ur", ur: "ur", "ur-pk": "ur",
        bengali: "bn", bn: "bn", "bn-bd": "bn", "bn-in": "bn",
        swahili: "sw", sw: "sw", "sw-ke": "sw", "sw-tz": "sw",
        tamil: "ta", ta: "ta", "ta-in": "ta", "ta-lk": "ta"
    };

    function intaNormalizeLocaleToken(v) {
        return String(v == null ? "" : v).trim().toLowerCase().replace(/_/g, "-");
    }

    window.intaResolveCmpLocaleSlug = function intaResolveCmpLocaleSlug() {
        var settings = window.INTA && window.INTA.settings;
        if (settings && settings.locale) {
            var forced = intaNormalizeLocaleToken(settings.locale);
            if (LOCALE_SLUG_MAP[forced]) {
                return LOCALE_SLUG_MAP[forced];
            }
            if (/^[a-z]{2}(-[a-z]{2})?$/.test(forced)) {
                return forced.split("-")[0];
            }
        }
    if (settings && settings.language) {
        var fromSetting = intaNormalizeLocaleToken(settings.language);
        if (fromSetting !== "auto" && fromSetting !== "") {
            if (LOCALE_SLUG_MAP[fromSetting]) {
                return LOCALE_SLUG_MAP[fromSetting];
            }
        }
    }
        var browser = intaNormalizeLocaleToken(
            (typeof intastellarCookieLanguage !== "undefined" && intastellarCookieLanguage)
                ? intastellarCookieLanguage
                : (navigator.language || navigator.userLanguage || "en")
        );
        if (LOCALE_SLUG_MAP[browser]) {
            return LOCALE_SLUG_MAP[browser];
        }
        var short = browser.split("-")[0];
        if (LOCALE_SLUG_MAP[short]) {
            return LOCALE_SLUG_MAP[short];
        }
        return "en";
    };

    window.intaCmpLocaleScriptUrl = function intaCmpLocaleScriptUrl(slug) {
        var settings = window.INTA && window.INTA.settings;
        var template = settings && settings.localeUrl;
        if (typeof template === "string" && template.indexOf("{locale}") !== -1) {
            return template.replace(/\{locale\}/g, slug);
        }
        if (typeof intastellarDevMode !== "undefined" && intastellarDevMode) {
            return "../../dev/languages/" + slug + ".dev.js";
        }
        return "https://cdn.intastellar.eu/languages/" + slug + ".js";
    };

    window.intaLoadCmpLocaleScript = function intaLoadCmpLocaleScript(slug) {
        slug = slug || window.intaResolveCmpLocaleSlug();
        if (window.__intaCmpLocalePayload && window.__intaCmpLocalePayload.slug === slug) {
            return Promise.resolve(true);
        }
        return new Promise(function (resolve) {
            var done = false;
            function finish(ok) {
                if (done) {
                    return;
                }
                done = true;
                resolve(!!ok);
            }
            var s = document.createElement("script");
            s.async = true;
            s.src = window.intaCmpLocaleScriptUrl(slug);
            s.onload = function () {
                finish(window.__intaCmpLocalePayload && window.__intaCmpLocalePayload.slug === slug);
            };
            s.onerror = function () {
                finish(false);
            };
            var head = document.head || document.getElementsByTagName("head")[0];
            if (head) {
                head.appendChild(s);
            } else {
                finish(false);
            }
            setTimeout(function () {
                finish(window.__intaCmpLocalePayload && window.__intaCmpLocalePayload.slug === slug);
            }, 4000);
        });
    };

    function intaEscapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (ch) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
        });
    }

    /*
     * Legitimate interest services from config.js (settings.legalBasis), each with a switch to
     * object. Empty when the site has none. Services on another basis such as contract can't be
     * objected to, so they aren't listed here.
     */
    function intaLegitimateInterestSectionHtml(C) {
        if (typeof window.intaLegalBasisServices !== "function") return "";
        var services = window.intaLegalBasisServices().filter(function (s) { return s.basis === "legitimate_interest"; });
        if (!services.length) return "";
        var T = C.legitimateInterest || {
            title: "Legitimate interest",
            description: "These services run without your consent because we have a legitimate interest in them. They don't store or read anything on your device. You can object to each one; it then stays off from your next page view.",
            allowedLabel: "Allowed"
        };
        var objections = window.intaLegalBasisObjections();
        var rows = services.map(function (s) {
            var name = intaEscapeHtml(s.name || s.id);
            return '<section class="intastellarSettings__control"><label class="checkMarkContainer">'
                + '<span class="intSettingsTitle">' + name + '</span>'
                + '<span class="intCheckmarkSliderContainer"><input class="intCookieSetting__checkbox" type="checkbox"'
                + ' data-inta-li="' + intaEscapeHtml(s.id) + '" aria-label="' + name + ': ' + intaEscapeHtml(T.allowedLabel) + '"'
                + ' onchange="intaSetLegalBasisObjection(this.getAttribute(\'data-inta-li\'), !this.checked)"'
                + (objections.indexOf(String(s.id)) === -1 ? " checked" : "")
                + '><span class="checkmark round"></span></span></label></section>';
        }).join("");
        return '<section id="inta-legitimate-interest"><h3>' + intaEscapeHtml(T.title) + '</h3><p>' + intaEscapeHtml(T.description) + '</p>'
            + rows + '</section>';
    }

    /*
     * Each category's legal basis from the Legal Basis page (settings.legalBasis.purposes), for the
     * visitor's regulation (GDPR Art. 13(1)(c)). Shown under the category's description; empty when
     * the site set none. It changes no blocking: the categories always wait for consent.
     * A locale can override the words as C.legalBasisLine = { label, object, bases: { id: text } }.
     */
    var INTA_LEGAL_BASIS_WORDS = {
        en: ["Legal basis", "You can object by switching it off.", { consent: "Consent", legitimate_interest: "Legitimate interests", contract: "Contract", legal_obligation: "Legal obligation", vital_interest: "Vital interests", public_task: "Public task", opt_out: "You can opt out", express_consent: "Express consent", implied_consent: "Implied consent" }],
        da: ["Retsgrundlag", "Du kan gøre indsigelse ved at slå det fra.", { consent: "Samtykke", legitimate_interest: "Legitim interesse", contract: "Kontrakt", legal_obligation: "Retlig forpligtelse", vital_interest: "Vitale interesser", public_task: "Offentlig myndighedsudøvelse" }],
        de: ["Rechtsgrundlage", "Sie können widersprechen, indem Sie es ausschalten.", { consent: "Einwilligung", legitimate_interest: "Berechtigtes Interesse", contract: "Vertrag", legal_obligation: "Rechtliche Verpflichtung", vital_interest: "Lebenswichtige Interessen", public_task: "Öffentliche Aufgabe" }],
        sv: ["Rättslig grund", "Du kan invända genom att stänga av det.", { consent: "Samtycke", legitimate_interest: "Berättigat intresse", contract: "Avtal", legal_obligation: "Rättslig förpliktelse", vital_interest: "Grundläggande intressen", public_task: "Allmänt intresse" }],
        nb: ["Rettslig grunnlag", "Du kan protestere ved å slå det av.", { consent: "Samtykke", legitimate_interest: "Berettiget interesse", contract: "Avtale", legal_obligation: "Rettslig forpliktelse", vital_interest: "Vitale interesser", public_task: "Allmennhetens interesse" }],
        nl: ["Rechtsgrond", "U kunt bezwaar maken door het uit te zetten.", { consent: "Toestemming", legitimate_interest: "Gerechtvaardigd belang", contract: "Overeenkomst", legal_obligation: "Wettelijke verplichting", vital_interest: "Vitale belangen", public_task: "Algemeen belang" }],
        fr: ["Base juridique", "Vous pouvez vous y opposer en le désactivant.", { consent: "Consentement", legitimate_interest: "Intérêt légitime", contract: "Contrat", legal_obligation: "Obligation légale", vital_interest: "Intérêts vitaux", public_task: "Mission d'intérêt public" }],
        es: ["Base jurídica", "Puede oponerse desactivándolo.", { consent: "Consentimiento", legitimate_interest: "Interés legítimo", contract: "Contrato", legal_obligation: "Obligación legal", vital_interest: "Intereses vitales", public_task: "Interés público" }],
        it: ["Base giuridica", "Puoi opporti disattivandolo.", { consent: "Consenso", legitimate_interest: "Legittimo interesse", contract: "Contratto", legal_obligation: "Obbligo legale", vital_interest: "Interessi vitali", public_task: "Interesse pubblico" }],
        pl: ["Podstawa prawna", "Możesz wnieść sprzeciw, wyłączając to.", { consent: "Zgoda", legitimate_interest: "Prawnie uzasadniony interes", contract: "Umowa", legal_obligation: "Obowiązek prawny", vital_interest: "Żywotne interesy", public_task: "Zadanie publiczne" }]
    };

    function intaLegalBasisWords() {
        var P = window.__intaCmpLocalePayload;
        var C = (P && P.categories) || {};
        var slug = String((P && P.slug) || document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
        var w = INTA_LEGAL_BASIS_WORDS[slug] || INTA_LEGAL_BASIS_WORDS.en;
        var o = C.legalBasisLine || {};
        return { label: o.label || w[0], object: o.object || w[1], bases: o.bases || w[2], fallback: INTA_LEGAL_BASIS_WORDS.en[2] };
    }

    /** "Legal basis: Legitimate interests. You can object by switching it off." for a purpose, or "". */
    window.intaLegalBasisLineText = function intaLegalBasisLineText(purpose) {
        if (typeof window.intaPurposeLegalBasis !== "function" || typeof window.intaVisitorLegalFramework !== "function") return "";
        var basis = window.intaPurposeLegalBasis(purpose, window.intaVisitorLegalFramework());
        if (!basis) return "";
        var W = intaLegalBasisWords();
        var name = W.bases[basis] || W.fallback[basis] || basis.charAt(0).toUpperCase() + basis.slice(1).replace(/_/g, " ");
        return W.label + ": " + name + "." + (basis === "legitimate_interest" ? " " + W.object : "");
    };

    /** Fills the category lines; run again when the legal basis or the visitor's location arrives. */
    window.intaRenderLegalBasisLines = function intaRenderLegalBasisLines() {
        var lines = document.querySelectorAll(".intaLegalBasisLine[data-inta-purpose]");
        for (var i = 0; i < lines.length; i++) {
            var text = window.intaLegalBasisLineText(lines[i].getAttribute("data-inta-purpose"));
            lines[i].textContent = text;
            lines[i].style.display = text ? "" : "none";
        }
    };

    function intaLegalBasisLineHtml(purpose) {
        var text = window.intaLegalBasisLineText(purpose);
        return '<p class="intaLegalBasisLine" data-inta-purpose="' + purpose + '"' + (text ? "" : ' style="display:none;"') + '>' + intaEscapeHtml(text) + '</p>';
    }

    window.intaBuildCmpUiFromLocale = function intaBuildCmpUiFromLocale(P) {
        if (!P || !P.categories) {
            if (typeof intastellarDevMode !== "undefined" && intastellarDevMode) {
                console.warn("[intaCmpLocale] Missing locale payload or categories", P);
            }
            return false;
        }
        try {
        var C = P.categories;
        intaInjectFinePrintStyles();
        var policyLabel = P.policyLinkLabel || "Privacy and cookie policy";
        var acceptShort = P.acceptShortLabel || P.acceptLabel || "Accept";
        var wrapStart = "<div class='intastellarCookie-settings__contentConatiner'><p>";
        var wrapEnd = "</p></div>";
        // overlay, banner, bannerV2 and premium show this longer text as their first layer
        // (nova shows builtMessage), so the Consent Mode notice goes in both.
        var builtSettingsMessage = (P.settingsMessage || "")
            + (P.consentModeNotice ? "<p class='intastellarCookie-consentModeNotice'>" + P.consentModeNotice + "</p>" : "")
            + generatePolicyUrl(policyLabel)
            + (P.settingsMessageSuffix || "")
            + intaRegionalRightsButtonsHtml()
            + (window.INTA.settings.design == "banner" && window.innerWidth > 768 ? generatePoweredBy() : "");
        var builtMessage =
            wrapStart
            + (P.bannerMessage || "")
            // Google Consent Mode runs in advanced mode: Google tags load before consent and send
            // cookieless pings even when the visitor declines, so the first layer must say so.
            + (P.consentModeNotice ? "</p><p class='intastellarCookie-consentModeNotice'>" + P.consentModeNotice : "")
            + wrapEnd
            + generatePolicyUrl(policyLabel)
            // The short text is nova's first layer (and the reopen card's): it needs the
            // rights buttons too, or nova visitors could not open any rights modal. Only the
            // rights buttons (POPIA/LGPD, with their translated labels) from the suffix — not
            // its "Intastellar Solutions privacy policy" link.
            + ((P.settingsMessageSuffix || "").match(/<button data-inta-rights="[^"]*"[^>]*>[\s\S]*?<\/button>/g) || []).join("")
            + intaRegionalRightsButtonsHtml()
            + (window.INTA.settings.design == "banner" && window.innerWidth > 768 ? generatePoweredBy() : "");
        var builtCookieBtn = generateCookieButtons(P.acceptLabel || "Accept", P.declineLabel || "Decline", P.settingsLabel || "Settings");
        intastellarShowHideDetailsText = P.showHideDetails || "Show details";
        if (P.cookieSettingsLabel) {
            intastellarCookieLanguageSettings = P.cookieSettingsLabel;
        }
        if (typeof bannerContent !== "undefined" && bannerContent && P.cookieSettingsLabel) {
            bannerContent.setAttribute("title", P.cookieSettingsLabel);
        }
        intastellarCookieButtons.innerHTML = '<section class="intCookieSaveSettingsContainer">'
            + ((window.INTA.settings.design == "banner" || window.INTA.settings.design == "bannerV2" && window.INTA.settings.logo && window.INTA.settings.logo != "")
                ? '<img class="intSettingsCompanyLogo" src="' + window.INTA.settings.logo + '" alt="Intastellar Solutions, International">' : "")
            + generateCookieSettingsButton(C.saveSettings, acceptShort)
            // No inline onclick here: these are wired via addEventListener
            // just below instead (see the comment there) — keeping both
            // double-fires every click (CSP-permissive browsers run the
            // inline handler AND the listener), toggling .view on then
            // immediately back off, so the panel never visibly opens.
            + '<button class="intLearnMoreBtn">' + intastellarShowHideDetailsText + '</button>'
            // The IAB vendor list only exists for sites that opted in to TCF (settings.tcf).
            + (intaTcfRequested() ? '<button class="openVendorList">' + intaVendorListButtonLabel() + '</button>' : '')
            // "nova" always shows attribution (no width gate) — the design is
            // free to use and must keep the "powered by" badge visible at all
            // times, on every viewport size. premium always showed it too (premium.js).
            + ((window.INTA.settings.design == "bannerV2" && window.innerWidth > 768) || window.INTA.settings.design == "nova" || window.INTA.settings.design == "premium" ? generatePoweredBy() : "")
            + "</section>";
        /* Wired via addEventListener rather than an onclick="" attribute: many production sites run a
           Content-Security-Policy without 'unsafe-inline', which silently drops inline event handlers
           (the buttons render but do nothing when clicked) while leaving script-attached listeners like
           this one unaffected. */
        var intaLearnMoreBtnEl = intastellarCookieButtons.querySelector(".intLearnMoreBtn");
        if (intaLearnMoreBtnEl) {
            intaLearnMoreBtnEl.addEventListener("click", function () { learnMore(this); });
        }
        var intaOpenVendorListBtnEl = intastellarCookieButtons.querySelector(".openVendorList");
        if (intaOpenVendorListBtnEl) {
            intaOpenVendorListBtnEl.addEventListener("click", function () { openVendorList(); });
        }
        moreFooter.innerHTML = intaBuildCmpSettingsFooterHtml(C);
        window.intaCmpUiState = {
            message: builtMessage,
            cookieBtn: builtCookieBtn,
            settingsMessage: builtSettingsMessage
        };
        window.__intaCmpLocaleApplied = true;
        return true;
        } catch (err) {
            if (typeof intastellarDevMode !== "undefined" && intastellarDevMode) {
                console.error("[intaCmpLocale] Failed to build banner UI from locale", err);
            }
            return false;
        }
    };

    /*
     * Legal fine print on the first layer (Google Consent Mode notice, TCF notice): it must stay
     * visible, but at body size it buries the banner's own message. Smaller, muted and set apart
     * by a hairline, so the message and the buttons stay what the visitor reads first. !important
     * because each design sizes `.intastellarCookieConstents__content-main p` itself.
     */
    function intaInjectFinePrintStyles() {
        if (document.getElementById("inta-fineprint-styles")) return;
        var style = document.createElement("style");
        style.id = "inta-fineprint-styles";
        style.textContent = [
            // Rights buttons that don't apply to this visitor (designs set display on these buttons)
            "[data-inta-rights][hidden]{display:none!important;}",
            ".intastellarCookie-consentModeNotice,.inta-tcf-notice p{font-size:12.5px!important;line-height:1.5!important;opacity:.78;}",
            ".intastellarCookie-consentModeNotice{margin-top:12px!important;padding-top:10px!important;border-top:1px solid rgba(128,128,128,.3);}",
            ".inta-tcf-notice{margin-top:6px!important;}",
            ".inta-tcf-notice p{margin:0 0 6px!important;}",
            ".inta-tcf-notice .inta-tcf-notice-item{margin:0 0 1px!important;}"
        ].join("");
        (document.head || document.documentElement).appendChild(style);
    }

    /*
     * Buttons for the rights modals that have no per-locale label: PIPEDA, Law 25, the
     * Australian Privacy Act and PDPL. Their modals (cb.dev.js) are written in the law's own
     * language, so each button is labelled in that language too. Shown only where the law
     * applies (the settings flags are set from the visitor's location); Law 25 replaces
     * PIPEDA in Quebec, matching which modal is created. Before this, these four modals were
     * built but nothing opened them.
     */
    function intaRightsButtonVisible(flag) {
        var S = (window.INTA && window.INTA.settings) || {};
        // Only a flag set by the location lookup (true) counts; a site's config object does not.
        if (flag === "pipeda") return S.pipeda === true && S.law25 !== true;
        return S[flag] === true;
    }

    function intaRegionalRightsButtonsHtml() {
        function btn(flag, fn, label) {
            return '<button data-inta-rights="' + flag + '"' + (intaRightsButtonVisible(flag) ? "" : " hidden")
                + ' onclick="' + fn + '()" class="intastellarCookie-settings__privacyLink">' + label + "</button>";
        }
        return btn("law25", "showLaw25Modal", "Vos droits en matière de vie privée (Loi 25)")
            + btn("pipeda", "showPIPEDAModal", "Your Privacy Rights (PIPEDA)")
            + btn("australianPrivacy", "showAustralianPrivacyModal", "Your Privacy Rights (Australian Privacy Act)")
            + btn("pdpl", "showPDPLModal", "حقوقك في الخصوصية (PDPL)");
    }

    /*
     * The banner is usually built before the visitor's location is known. All rights buttons
     * are rendered hidden and this shows the ones that apply; intaApplyGeoRegionalDefaults
     * (uc.js) calls it once the location lookup has set the flags.
     */
    window.intaSyncRightsButtons = function intaSyncRightsButtons() {
        document.querySelectorAll("[data-inta-rights]").forEach(function (b) {
            b.hidden = !intaRightsButtonVisible(b.getAttribute("data-inta-rights"));
        });
    };

    window.intaBuildCmpSettingsFooterHtml = function intaBuildCmpSettingsFooterHtml(C) {
        var uidHtml = "<p>ID: " + ((getCookie(int_hideCookieBannerName))
            ? JSON.parse(decodeIntaConsentsObject(getCookie(int_hideCookieBannerName).split(".")[2])).uid
            : intaConsentsObjectVariable.uid) + "</p>";
        // "nova" lists the legitimate-interest services right under the last category toggle, so
        // every switch sits together; the other designs keep it at the end of the details list.
        var liHtml = intaLegitimateInterestSectionHtml(C);
        var liInForm = window.INTA && window.INTA.settings && window.INTA.settings.design === "nova";
        return '<article class="intCookieSetting__form">'
            + '<section class="intastellarSettings__control"><label class="intSettingDisabled checkMarkContainer">'
            + '<span class="intSettingsTitle">' + C.necessary.title + '</span>'
            + '<span class="intCheckmarkSliderContainer"><input class="intCookieSetting__checkbox" type="checkbox" disabled checked><span class="checkmark round"></span></span></label></section>'
            + '<section class="intastellarSettings__control"><label class="checkMarkContainer">'
            + '<span class="intSettingsTitle">' + C.functional.title + '</span>'
            + '<span class="intCheckmarkSliderContainer"><input onchange="updateSaveButtonText()" class="intCookieSetting__checkbox" id="functional" type="checkbox" '
            + intaConsentCheckboxAttr("functionalCookies") + '><span class="checkmark round"></span></span></label></section>'
            + '<section class="intastellarSettings__control"><label class="checkMarkContainer">'
            + '<span class="intSettingsTitle">' + C.statisic.title + '</span>'
            + '<span class="intCheckmarkSliderContainer"><input onchange="updateSaveButtonText()" class="intCookieSetting__checkbox" id="statics" type="checkbox" '
            + intaConsentCheckboxAttr("staticsticCookies") + '><span class="checkmark round"></span></span></label></section>'
            + '<section class="intastellarSettings__control"><label class="checkMarkContainer">'
            + '<span class="intSettingsTitle">' + C.marketing.title + '</span>'
            + '<span class="intCheckmarkSliderContainer"><input onchange="updateSaveButtonText()" class="intCookieSetting__checkbox" id="marketing" type="checkbox" '
            + intaConsentCheckboxAttr("advertisementCookies") + '><span class="checkmark round"></span></span></label></section>'
            + (liInForm ? liHtml : "")
            + "</article>"
            + '<section class="intastellar_privacyPolicy"></section>'
            + '<article class="intReadMore">'
            + '<section class="required">' + uidHtml
            + '<h3 class="intaExpandCookieList">' + C.necessary.title + ' <span class="intaCookieCount" id="inta-cookie-count-necessary">(' + intaCountCookiesInList(inta_requiredCookieList) + ')</span> <i class="intastellar__arrow"></i></h3><p>' + C.necessary.description + '</p>'
            + '<article class="intaCookieListOverview">' + listAllCookies(inta_requiredCookieList) + "</article></section>"
            + "<section><h3 class=\"intaExpandCookieList\">" + C.functional.title + ' <span class="intaCookieCount" id="inta-cookie-count-functional"></span> <i class="intastellar__arrow"></i></h3><p>' + C.functional.description + '</p>' + intaLegalBasisLineHtml("functional")
            + '<article class="intaCookieListOverview" id="inta-cookie-list-functional"></article></section>'
            + "<section><h3 class=\"intaExpandCookieList\">" + C.statisic.title + ' <span class="intaCookieCount" id="inta-cookie-count-statistics"></span> <i class="intastellar__arrow"></i></h3><p>' + C.statisic.description + '</p>' + intaLegalBasisLineHtml("analytics")
            + '<article class="intaCookieListOverview" id="inta-cookie-list-statistics"></article></section>'
            + "<section><h3 class=\"intaExpandCookieList\">" + C.marketing.title + ' <span class="intaCookieCount" id="inta-cookie-count-marketing"></span> <i class="intastellar__arrow"></i></h3><p>' + C.marketing.description + '</p>' + intaLegalBasisLineHtml("marketing")
            + '<article class="intaCookieListOverview" id="inta-cookie-list-marketing"></article></section>'
            /* Security and unclassified are informational-only categories from the cookie-banner API
               (no consent toggle). They're hidden until intaApplyCookieBannerApiData finds cookies in
               them, since most sites will have none. */
            + '<section id="inta-cookie-section-security" style="display:none;"><h3 class="intaExpandCookieList">' + (C.security ? C.security.title : 'Security') + ' <span class="intaCookieCount" id="inta-cookie-count-security"></span> <i class="intastellar__arrow"></i></h3><p>' + (C.security ? C.security.description : 'Security cookies help identify and prevent security risks, detect fraudulent activity, and protect our website and its users.') + '</p>'
            + '<article class="intaCookieListOverview" id="inta-cookie-list-security"></article></section>'
            + '<section id="inta-cookie-section-unclassified" style="display:none;"><h3 class="intaExpandCookieList">' + (C.unclassified ? C.unclassified.title : 'Unclassified') + ' <span class="intaCookieCount" id="inta-cookie-count-unclassified"></span> <i class="intastellar__arrow"></i></h3><p>' + (C.unclassified ? C.unclassified.description : 'Cookies that have not yet been classified into a category are listed here. We are working with the providers of these individual cookies to classify them.') + '</p>'
            + '<article class="intaCookieListOverview" id="inta-cookie-list-unclassified"></article></section>'
            + (liInForm ? "" : liHtml)
            + "</article>";
    };

    window.intaTryApplyPreloadedCmpLocale = function intaTryApplyPreloadedCmpLocale() {
        var settings = window.INTA && window.INTA.settings;
        if (settings && settings.localeSplit === false) {
            return false;
        }
        if (window.__intaCmpLocalePayload && typeof window.intaBuildCmpUiFromLocale === "function") {
            return window.intaBuildCmpUiFromLocale(window.__intaCmpLocalePayload);
        }
        return false;
    };

    window.intaBuildCmpEnFallbackPayload = function intaBuildCmpEnFallbackPayload() {
        var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "left" : "right";
        return {
            slug: "en",
            cookieSettingsLabel: "Cookie Settings",
            showHideDetails: "Show details",
            acceptLabel: "Accept",
            acceptShortLabel: "Accept",
            declineLabel: "Decline All",
            settingsLabel: "Settings",
            policyLinkLabel: "Our Privacy and cookie Policy",
            bannerMessage: "By accepting all cookies, you support " + document.domain + " in developing a better solution for you. </p><p> Select whether you want to allow only the necessary cookies or whether you want to allow all cookies.",
            consentModeNotice: "We use Google Consent Mode (advanced). Before you give consent, and even if you decline, Google tags on this website still send cookieless pings to Google (for example, that a page was viewed), without setting or reading cookies on your device.",
            settingsMessage: "<h3 style=\"    font-size: 25px;\">You're in control</h3>"
                + "<p>We and our trusted partners use technologies, such as cookies, to collect information for various purposes, including:</p>"
                + "<ol><li>Functionality</li><li>Analytics</li><li>Advertising</li></ol>"
                + "<p>By clicking 'Accept', you consent to all of these purposes. Alternatively, you can select the specific purposes you agree to by ticking the checkboxes and clicking 'Save Settings'.</p>"
                + "<p>You can withdraw your consent at any time by clicking the small icon in the bottom " + arrangeWord + " corner of the website.</p>",
            settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
                + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
                + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International privacy policy</button>',
            categories: {
                saveSettings: "Decline All",
                necessary: {
                    title: "Necessary",
                    description: "Required web technologies and cookies are essential for making our website accessible and functional for you. They enable key features, such as navigation, proper display in your browser, and managing your consent preferences. Without these technologies and cookies, our website cannot function properly."
                },
                functional: {
                    title: "Functional",
                    description: "Functional cookies allow us to store information that alters how the website appears or behaves, such as your preferred language or region."
                },
                statisic: {
                    title: "Analytics",
                    description: "We strive to continuously enhance the user experience and performance of our website. To achieve this, we use analytical technologies (including cookies) that pseudonymously track and assess how, when, and which features and content of our website are used. This data helps us improve our site for users."
                },
                marketing: {
                    title: "Marketing",
                    description: "We use web technologies (including cookies) from trusted partners to deliver content and advertisements tailored specifically to you on websites and social media platforms. This content is selected and displayed based on your browsing behavior. Advertising and marketing cookies are used to show relevant ads and campaigns, tracking visitors across sites and gathering information to present personalized advertisements."
                }
            }
        };
    };

    window.intaEnsureCmpLocaleApplied = function intaEnsureCmpLocaleApplied() {
        if (window.__intaCmpLocalePayload && typeof window.intaBuildCmpUiFromLocale === "function") {
            if (window.intaBuildCmpUiFromLocale(window.__intaCmpLocalePayload)) {
                return true;
            }
        }
        var fallback = window.intaBuildCmpEnFallbackPayload();
        if (fallback && typeof window.intaBuildCmpUiFromLocale === "function") {
            window.__intaCmpLocalePayload = fallback;
            return window.intaBuildCmpUiFromLocale(fallback);
        }
        return false;
    };
})();
