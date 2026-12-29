(function () {
    var categories = {
    saveSettings: "Weigeren",
    necessary: {
        title: "Noodzakelijk",
        description: "Noodzakelijke webtechnologieën en cookies maken onze website technisch toegankelijk en bruikbaar voor u. Dit geldt voor fundamentele basisfunctionaliteiten zoals navigatie op de website, correcte weergave in uw internetbrowser of het vragen van uw toestemming. Zonder deze webtechnologieën en cookies werkt onze website niet."
    },
    functional: {
        title: "Functioneel",
        description: "Functionele cookies maken het mogelijk informatie op te slaan die de manier waarop de website verschijnt of werkt, verandert. Bijvoorbeeld uw voorkeurstaal of regio."
    },
    statisic: {
        title: "Analyse",
        description: "We willen de gebruiksvriendelijkheid en prestaties van onze websites voortdurend verbeteren. Daarom gebruiken we analyse technologieën (inclusief cookies) die pseudoniem meten en evalueren welke functies en inhoud van onze websites worden gebruikt, hoe en hoe vaak. Op basis hiervan kunnen we onze websites verbeteren voor gebruikers."
    },
    marketing: {
        title: "Marketing",
        description: "We gebruiken webtechnologieën (ook cookies) van geselecteerde partners om u inhoud en advertenties te tonen die speciaal op u zijn afgestemd op websites en sociale media. Deze inhoud wordt geselecteerd en weergegeven op basis van uw gebruiksgedrag. Advertentie- of marketingcookies worden gebruikt om bezoekers relevante advertenties en marketingcampagnes te bieden. Deze cookies volgen bezoekers over websites heen en verzamelen informatie om aangepaste advertenties te leveren."
    },
    security: {
        title: "Beveiliging",
        description: "Beveiligingscookies helpen bij het identificeren en voorkomen van beveiligingsrisico's, het opsporen van frauduleuze activiteiten en het beschermen van onze website en haar gebruikers."
    },
    unclassified: {
        title: "Niet-geclassificeerd",
        description: "Cookies die nog niet in een categorie zijn ingedeeld, worden hier weergegeven. We werken samen met de aanbieders van deze individuele cookies om ze te classificeren."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "linker" : "rechter";
    window.__intaCmpLocalePayload = {
        slug: "nl",
        cookieSettingsLabel: "Cookie-instellingen",
        showHideDetails: "Toon details",
        acceptLabel: "Accepteren",
        acceptShortLabel: "Accepteren",
        declineLabel: "Weigeren",
        saveSelectionLabel: "Opslaan",
        settingsLabel: "Instellingen",
        policyLinkLabel: "Ons privacy- en cookiebeleid",
        bannerMessage: "Door alle cookies te accepteren, ondersteunt u " + document.domain + " bij het ontwikkelen van een betere oplossing voor u.</p><p>Kies of u alleen de noodzakelijke cookies wilt toestaan of dat u alle cookies wilt toestaan.",
        consentModeNotice: "Wij gebruiken Google Consent Mode (geavanceerd). Voordat je toestemming geeft, en ook als je weigert, sturen Google-tags op deze website nog steeds cookieloze pings naar Google (bijvoorbeeld dat een pagina is bekeken), zonder cookies op je apparaat te plaatsen of uit te lezen.",
        tcf: {
            "tcfNoticeIntro": "Met je toestemming slaan {partners} informatie op een apparaat op en/of openen we deze, zoals cookies, en verwerken we persoonsgegevens, zoals unieke identificatoren en standaardinformatie die door een apparaat wordt verzonden, voor:",
            "tcfNoticePartners": "wij en onze partners",
            "tcfNoticePartnersCount": "wij en onze {count} partners",
            "tcfNoticeChoices": "Sommige partners baseren zich op gerechtvaardigd belang in plaats van toestemming — je kunt daartegen bezwaar maken en per doel en per partner kiezen onder ‘{details}’ › ‘{ads}’. Je kunt je keuzes op elk moment wijzigen of intrekken via het pictogram voor privacyinstellingen; ze gelden alleen voor deze website.",
            "tcfNoticeVendorList": "Bekijk onze partners",
            "tcfNoticeVendorListCount": "Bekijk onze {count} partners",
            "tcfTabAds": "Advertentie-instellingen",
            "tcfTabCookies": "Cookies"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">U bent in controle</h3>"
            + "<p>Wij en onze zakenpartners gebruiken technologieën, waaronder cookies, om informatie over u te verzamelen voor verschillende doeleinden, waaronder:</p>"
            + "<ol>"
            + "<li>Functioneel</li>"
            + "<li>Analyse</li>"
            + "<li>Reclame</li>"
            + "</ol>"
            + "<p>Door op 'Accepteren' te klikken, geeft u uw toestemming voor al deze doeleinden. U kunt ook beslissen welke doeleinden u wilt goedkeuren door het selectievakje naast het doel aan te vinken en op 'Instellingen opslaan' te klikken.</p>"
            + "<p>U kunt uw toestemming te allen tijde intrekken door op het kleine pictogram te klikken onderaan de " + arrangeWord + " hoek van de website.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International privacybeleid</button>',
        categories: categories
    };
})();
