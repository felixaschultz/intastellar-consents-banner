(function () {
    var categories = {
    saveSettings: "Odmítnout vše",
    necessary: {
        title: "Nezbytné",
        description: "Nezbytné webové technologie a soubory cookie jsou nutné k tomu, aby byl náš web pro vás přístupný a funkční. Umožňují klíčové funkce, jako je navigace, správné zobrazení ve vašem prohlížeči a správa vašich preferencí souhlasu. Bez těchto technologií a souborů cookie nemůže náš web fungovat správně."
    },
    functional: {
        title: "Funkční",
        description: "Funkční soubory cookie nám umožňují ukládat informace, které mění vzhled nebo chování webu, například váš preferovaný jazyk nebo region."
    },
    statisic: {
        title: "Analytika",
        description: "Neustále se snažíme zlepšovat uživatelský zážitek a výkon našeho webu. K tomu využíváme analytické technologie (včetně souborů cookie), které pseudonymně měří a vyhodnocují, které funkce a obsah našeho webu jsou používány, jak a jak často. Tato data nám pomáhají web pro uživatele zlepšovat."
    },
    marketing: {
        title: "Marketing",
        description: "Využíváme webové technologie (včetně souborů cookie) od důvěryhodných partnerů k poskytování obsahu a reklam přizpůsobených právě vám na webových stránkách a platformách sociálních médií. Tento obsah je vybírán a zobrazován na základě vašeho chování při procházení. Reklamní a marketingové soubory cookie se používají k zobrazování relevantních reklam a kampaní, sledování návštěvníků napříč weby a shromažďování informací pro zobrazení personalizovaných reklam."
    },
    security: {
        title: "Zabezpečení",
        description: "Bezpečnostní soubory cookie pomáhají identifikovat a předcházet bezpečnostním rizikům, odhalovat podvodné aktivity a chránit náš web a jeho uživatele."
    },
    unclassified: {
        title: "Nezařazené",
        description: "Soubory cookie, které dosud nebyly zařazeny do žádné kategorie, jsou uvedeny zde. Spolupracujeme s poskytovateli jednotlivých souborů cookie na jejich zařazení."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "levém" : "pravém";
    window.__intaCmpLocalePayload = {
        slug: "cs",
        cookieSettingsLabel: "Nastavení cookies",
        showHideDetails: "Zobrazit podrobnosti",
        acceptLabel: "Přijmout",
        acceptShortLabel: "Přijmout",
        declineLabel: "Odmítnout vše",
        saveSelectionLabel: "Uložit",
        settingsLabel: "Nastavení",
        policyLinkLabel: "Naše zásady ochrany osobních údajů a cookies",
        bannerMessage: "Přijetím všech souborů cookie podporujete " + document.domain + " ve vývoji lepšího řešení pro vás.</p><p>Vyberte, zda chcete povolit pouze nezbytné soubory cookie, nebo povolit všechny soubory cookie.",
        consentModeNotice: "Používáme režim souhlasu Google (pokročilý). Než udělíte souhlas, a i když jej odmítnete, značky Google na tomto webu stále odesílají společnosti Google pingy bez souborů cookie (např. že byla zobrazena stránka), aniž by na vašem zařízení ukládaly nebo četly soubory cookie.",
        tcf: {
            "tcfNoticeIntro": "S vaším souhlasem {partners} ukládáme informace do zařízení a/nebo k nim přistupujeme, například soubory cookie, a zpracováváme osobní údaje, například jedinečné identifikátory a standardní informace odesílané zařízením, za těmito účely:",
            "tcfNoticePartners": "my a naši partneři",
            "tcfNoticePartnersCount": "my a naši partneři ({count})",
            "tcfNoticeChoices": "Někteří partneři se místo souhlasu opírají o oprávněný zájem — můžete proti tomu vznést námitku a vybrat pro každý účel a každého partnera v části „{details}“ › „{ads}“. Své volby můžete kdykoli změnit nebo odvolat pomocí ikony nastavení soukromí; platí pouze pro tento web.",
            "tcfNoticeVendorList": "Zobrazit naše partnery",
            "tcfNoticeVendorListCount": "Zobrazit naše partnery ({count})",
            "tcfTabAds": "Nastavení reklam",
            "tcfTabCookies": "Soubory cookie"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Máte vše pod kontrolou</h3>"
            + "<p>My i naši důvěryhodní partneři používáme technologie, jako jsou soubory cookie, ke shromažďování informací pro různé účely, mimo jiné:</p>"
            + "<ol>"
            + "<li>Funkční</li>"
            + "<li>Analytika</li>"
            + "<li>Marketing</li>"
            + "</ol>"
            + "<p>Kliknutím na „Přijmout“ souhlasíte se všemi těmito účely. Případně si můžete vybrat konkrétní účely, se kterými souhlasíte, zaškrtnutím políček a kliknutím na „Uložit nastavení“.</p>"
            + "<p>Svůj souhlas můžete kdykoli odvolat kliknutím na malou ikonu v " + arrangeWord + " dolním rohu webu.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Zásady ochrany osobních údajů Intastellar Solutions, International</button>',
        categories: categories
    };
})();
