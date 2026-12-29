(function () {
    var categories = {
    saveSettings: "Avvisa",
    necessary: {
        title: "Nödvändiga",
        description: "Nödvändiga webbteknologier och cookies gör vår webbplats tekniskt tillgänglig och användbar för dig. Detta gäller grundläggande basfunktioner som navigering på webbplatsen, korrekt visning i din webbläsare eller begäran om ditt samtycke. Utan dessa webbteknologier och cookies fungerar inte vår webbplats."
    },
    functional: {
        title: "Funktionell",
        description: "Funktionella cookies gör det möjligt att spara information som ändrar hur webbplatsen visas eller fungerar. Till exempel ditt föredragna språk eller region."
    },
    statisic: {
        title: "Analys",
        description: "Vi vill ständigt förbättra användarvänligheten och prestandan på våra webbplatser. Därför använder vi analys tekniker (inklusive cookies) som pseudonymt mäter och utvärderar vilka funktioner och innehåll på våra webbplatser som används, hur och hur ofta. På denna grund kan vi förbättra våra webbplatser för användarna."
    },
    marketing: {
        title: "Marknadsföring",
        description: "Vi använder webbteknologier (även cookies) från utvalda partners för att kunna visa dig innehåll och annonser som är speciellt anpassade för dig på webbplatser och sociala medier. Detta innehåll väljs och visas baserat på ditt användarbeteende. Annons- eller marknadsföringscookies används för att ge besökare relevanta annonser och marknadsföringskampanjer. Dessa cookies spårar besökare över webbplatser och samlar in information för att tillhandahålla anpassade annonser."
    },
    security: {
        title: "Säkerhet",
        description: "Säkerhetscookies hjälper till att identifiera och förhindra säkerhetsrisker, upptäcka bedräglig aktivitet och skydda vår webbplats och dess användare."
    },
    unclassified: {
        title: "Oklassificerade",
        description: "Cookies som ännu inte har klassificerats i en kategori listas här. Vi arbetar med leverantörerna av dessa enskilda cookies för att klassificera dem."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "vänster" : "höger";
    window.__intaCmpLocalePayload = {
        slug: "sv",
        cookieSettingsLabel: "Kakinställningar",
        showHideDetails: "Visa detaljer",
        acceptLabel: "Acceptera",
        acceptShortLabel: "Acceptera",
        declineLabel: "Avvisa",
        saveSelectionLabel: "Spara",
        settingsLabel: "Inställningar",
        policyLinkLabel: "Vår integritets- och cookiepolicy",
        bannerMessage: "Genom att acceptera alla cookies stöder du " + document.domain + " i att utveckla en bättre lösning för dig.</p><p>Välj om du vill tillåta endast nödvändiga cookies eller om du vill tillåta alla cookies.",
        consentModeNotice: "Vi använder Google Consent Mode (avancerat). Innan du ger ditt samtycke, och även om du avböjer, skickar Google-taggar på denna webbplats fortfarande cookiefria pingar till Google (t.ex. att en sida visades), utan att sätta eller läsa cookies på din enhet.",
        tcf: {
            "tcfNoticeIntro": "Med ditt samtycke lagrar och/eller får {partners} åtkomst till information på en enhet, till exempel cookies, och behandlar personuppgifter, till exempel unika identifierare och standardinformation som skickas av en enhet, för:",
            "tcfNoticePartners": "vi och våra partner",
            "tcfNoticePartnersCount": "vi och våra {count} partner",
            "tcfNoticeChoices": "Vissa partner använder berättigat intresse i stället för samtycke — du kan invända mot det och välja per ändamål och per partner under ”{details}” › ”{ads}”. Du kan när som helst ändra eller återkalla dina val via ikonen för integritetsinställningar; de gäller endast denna webbplats.",
            "tcfNoticeVendorList": "Se våra partner",
            "tcfNoticeVendorListCount": "Se våra {count} partner",
            "tcfTabAds": "Annonsinställningar",
            "tcfTabCookies": "Cookies"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Du har kontrollen</h3>"
            + "<p>Vi och våra affärspartners använder teknik, inklusive cookies, för att samla in information om dig för olika ändamål, inklusive:</p>"
            + "<ol>"
            + "<li>Funktionell</li>"
            + "<li>Analys</li>"
            + "<li>Marknadsföring</li>"
            + "</ol>"
            + "<p>Genom att klicka på \"Acceptera\" ger du ditt samtycke till alla dessa ändamål. Du kan också välja att specificera de ändamål du samtycker till genom att markera rutan bredvid ändamålet och klicka på \"Spara inställningar\".</p>"
            + "<p>Du kan återkalla ditt samtycke när som helst genom att klicka på den lilla ikonen längst ned " + arrangeWord + " hörn av webbplatsen.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International integritetspolicy</button>',
        categories: categories
    };
})();
