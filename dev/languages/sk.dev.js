(function () {
    var categories = {
    saveSettings: "Odmietnuť všetko",
    necessary: {
        title: "Nevyhnutné",
        description: "Nevyhnutné webové technológie a súbory cookie sú potrebné na to, aby bola naša webová stránka pre vás prístupná a funkčná. Umožňujú kľúčové funkcie, ako je navigácia, správne zobrazenie vo vašom prehliadači a správa vašich preferencií súhlasu. Bez týchto technológií a súborov cookie nemôže naša webová stránka správne fungovať."
    },
    functional: {
        title: "Funkčné",
        description: "Funkčné súbory cookie nám umožňujú ukladať informácie, ktoré menia vzhľad alebo správanie webovej stránky, napríklad váš preferovaný jazyk alebo región."
    },
    statisic: {
        title: "Analytika",
        description: "Neustále sa snažíme zlepšovať používateľský zážitok a výkon našej webovej stránky. Na dosiahnutie tohto cieľa používame analytické technológie (vrátane súborov cookie), ktoré pseudonymne merajú a vyhodnocujú, ktoré funkcie a obsah našej webovej stránky sú používané, ako a ako často. Tieto údaje nám pomáhajú zlepšovať stránku pre používateľov."
    },
    marketing: {
        title: "Marketing",
        description: "Používame webové technológie (vrátane súborov cookie) od dôveryhodných partnerov na poskytovanie obsahu a reklám prispôsobených práve vám na webových stránkach a platformách sociálnych médií. Tento obsah je vyberaný a zobrazovaný na základe vášho správania pri prehliadaní. Reklamné a marketingové súbory cookie sa používajú na zobrazovanie relevantných reklám a kampaní, sledovanie návštevníkov naprieč stránkami a zhromažďovanie informácií na zobrazenie personalizovaných reklám."
    },
    security: {
        title: "Zabezpečenie",
        description: "Bezpečnostné súbory cookie pomáhajú identifikovať a predchádzať bezpečnostným rizikám, odhaľovať podvodnú činnosť a chrániť našu webovú stránku a jej používateľov."
    },
    unclassified: {
        title: "Nezaradené",
        description: "Súbory cookie, ktoré ešte neboli zaradené do žiadnej kategórie, sú uvedené tu. Spolupracujeme s poskytovateľmi jednotlivých súborov cookie na ich zaradení."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "ľavom" : "pravom";
    window.__intaCmpLocalePayload = {
        slug: "sk",
        cookieSettingsLabel: "Nastavenia cookies",
        showHideDetails: "Zobraziť podrobnosti",
        acceptLabel: "Prijať",
        acceptShortLabel: "Prijať",
        declineLabel: "Odmietnuť všetko",
        saveSelectionLabel: "Uložiť nastavenia",
        settingsLabel: "Nastavenia",
        policyLinkLabel: "Naše zásady ochrany osobných údajov a cookies",
        bannerMessage: "Prijatím všetkých súborov cookie podporujete " + document.domain + " pri vývoji lepšieho riešenia pre vás.</p><p>Vyberte, či chcete povoliť iba nevyhnutné súbory cookie, alebo povoliť všetky súbory cookie.",
        consentModeNotice: "Používame režim súhlasu Google (pokročilý). Pred udelením súhlasu, a aj keď ho odmietnete, značky Google na tejto webovej stránke naďalej odosielajú spoločnosti Google pingy bez súborov cookie (napr. že bola zobrazená stránka), bez ukladania alebo čítania súborov cookie vo vašom zariadení.",
        tcf: {
            "tcfNoticeIntro": "S vaším súhlasom {partners} ukladáme informácie do zariadenia a/alebo k nim pristupujeme, napríklad súbory cookie, a spracúvame osobné údaje, napríklad jedinečné identifikátory a štandardné informácie odosielané zariadením, na tieto účely:",
            "tcfNoticePartners": "my a naši partneri",
            "tcfNoticePartnersCount": "my a naši partneri ({count})",
            "tcfNoticeChoices": "Niektorí partneri sa namiesto súhlasu opierajú o oprávnený záujem — môžete proti tomu namietať a vybrať pre každý účel a každého partnera v časti „{details}“ › „{ads}“. Svoje voľby môžete kedykoľvek zmeniť alebo odvolať pomocou ikony nastavení súkromia; platia len pre túto webovú stránku.",
            "tcfNoticeVendorList": "Zobraziť našich partnerov",
            "tcfNoticeVendorListCount": "Zobraziť našich partnerov ({count})",
            "tcfTabAds": "Nastavenia reklám",
            "tcfTabCookies": "Súbory cookie"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Máte to pod kontrolou</h3>"
            + "<p>My aj naši dôveryhodní partneri používame technológie, ako sú súbory cookie, na zhromažďovanie informácií na rôzne účely, okrem iného:</p>"
            + "<ol>"
            + "<li>Funkčné</li>"
            + "<li>Analytika</li>"
            + "<li>Marketing</li>"
            + "</ol>"
            + "<p>Kliknutím na „Prijať“ súhlasíte so všetkými týmito účelmi. Prípadne si môžete vybrať konkrétne účely, s ktorými súhlasíte, zaškrtnutím políčok a kliknutím na „Uložiť nastavenia“.</p>"
            + "<p>Svoj súhlas môžete kedykoľvek odvolať kliknutím na malú ikonu v " + arrangeWord + " dolnom rohu webovej stránky.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Zásady ochrany osobných údajov Intastellar Solutions, International</button>',
        categories: categories
    };
})();
