(function () {
    var categories = {
    saveSettings: "Weier",
    necessary: {
        title: "Noodsaaklik",
        description: "Noodsaaklike webtegnologieë en koekies maak ons webwerf tegnies toeganklik en bruikbaar vir u. Dit geld vir fundamentele basiese funksies soos navigasie op die webwerf, korrekte vertoon in u internetblaaier of versoek om u toestemming. Sonder hierdie webtegnologieë en koekies werk ons webwerf nie."
    },
    functional: {
        title: "Funksioneel",
        description: "Funksionele koekies maak dit moontlik om inligting te stoor wat die voorkoms of gedrag van die webwerf verander. Byvoorbeeld, u voorkeurtaal of -streek."
    },
    statisic: {
        title: "Analise",
        description: "Ons wil die bruikbaarheid en prestasie van ons webwerwe voortdurend verbeter. Daarom gebruik ons analise tegnologieë (insluitend koekies) wat pseudoniem meet en evalueer watter funksies en inhoud van ons webwerwe gebruik word, hoe en hoe gereeld. Op hierdie basis kan ons ons webwerwe vir gebruikers verbeter."
    },
    marketing: {
        title: "Bemarking",
        description: "Ons gebruik webtegnologieë (ook koekies) van geselekte vennote om u inhoud en advertensies te wys wat spesifiek vir u opgestel is op webwerwe en sosiale media. Hierdie inhoud word gekies en vertoon op grond van u gebruiksgedrag. Advertensie- of bemarkingskoekies word gebruik om besoekers relevante advertensies en bemarkingsveldtogte te bied. Hierdie koekies volg besoekers oor verskillende webwerwe en versamel inligting om gepersonaliseerde advertensies te lewer."
    },
    security: {
        title: "Sekuriteit",
        description: "Sekuriteitskoekies help om sekuriteitsrisiko's te identifiseer en te voorkom, bedrieglike aktiwiteit op te spoor en ons webwerf en sy gebruikers te beskerm."
    },
    unclassified: {
        title: "Ongeklassifiseer",
        description: "Koekies wat nog nie in 'n kategorie geklassifiseer is nie, word hier gelys. Ons werk saam met die verskaffers van hierdie individuele koekies om hulle te klassifiseer."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "linker" : "regter";
    window.__intaCmpLocalePayload = {
        slug: "af",
        cookieSettingsLabel: "Koekie Instellings",
        showHideDetails: "Wys besonderhede",
        acceptLabel: "Aanvaar",
        acceptShortLabel: "Aanvaar",
        declineLabel: "Weier",
        saveSelectionLabel: "Stoor instellings",
        settingsLabel: "Instellings",
        policyLinkLabel: "Ons Privaatheids- en koekiebeleid",
        bannerMessage: "Deur alle koekies te aanvaar, ondersteun u " + document.domain + " in die ontwikkeling van 'n beter oplossing vir u.</p><p>Kies of u slegs die nodige koekies wil toelaat of of u alle koekies wil toelaat.",
        consentModeNotice: "Ons gebruik Google se toestemmingsmodus (gevorderd). Voordat jy toestemming gee, en selfs as jy weier, stuur Google-etikette op hierdie webwerf steeds koekievrye pings na Google (byvoorbeeld dat 'n bladsy besigtig is), sonder om koekies op jou toestel te stel of te lees.",
        tcf: {
            "tcfNoticeIntro": "Met jou toestemming stoor {partners} inligting op 'n toestel en/of kry toegang daartoe, soos koekies, en verwerk persoonlike data, soos unieke identifiseerders en standaardinligting wat deur 'n toestel gestuur word, vir:",
            "tcfNoticePartners": "ons en ons vennote",
            "tcfNoticePartnersCount": "ons en ons {count} vennote",
            "tcfNoticeChoices": "Sommige vennote steun op regmatige belang in plaas van toestemming — jy kan daarteen beswaar maak en per doel en per vennoot kies onder “{details}” › “{ads}”. Jy kan jou keuses enige tyd verander of terugtrek via die ikoon vir privaatheidsinstellings; hulle geld slegs vir hierdie webwerf.",
            "tcfNoticeVendorList": "Sien ons vennote",
            "tcfNoticeVendorListCount": "Sien ons {count} vennote",
            "tcfTabAds": "Advertensie-instellings",
            "tcfTabCookies": "Koekies"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Jy is in beheer</h3>"
            + "<p>Ons en ons sakevennote gebruik tegnologieë, insluitend koekies, om inligting oor jou vir verskillende doeleindes in te samel, insluitend:</p>"
            + "<ol>"
            + "<li>Funksionaliteit</li>"
            + "<li>Analise</li>"
            + "<li>Advertering</li>"
            + "</ol>"
            + "<p>Deur op 'Aanvaar' te klik, gee jy toestemming vir al hierdie doeleindes. Jy kan ook die spesifieke doeleindes waarvoor jy toestemming gee, kies deur die keuselys langs die doelwit aan te dui en op 'Stoor instellings' te klik.</p>"
            + "<p>Jy kan jou toestemming te eniger tyd intrek deur op die klein ikoon in die onderkant " + arrangeWord + " hoek van die webwerf te klik.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Jou POPIA-privaatheidsregte</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International privaatheidsbeleid</button>',
        categories: categories
    };
})();
