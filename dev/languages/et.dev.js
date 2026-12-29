(function () {
    var categories = {
    saveSettings: "Keeldu",
    necessary: {
        title: "Nõutav",
        description: "Nõutavad veebitehnoloogiad ja küpsised muudavad meie veebisaidi tehniliselt kättesaadavaks ja kasutatavaks. See kehtib põhiliste funktsioonide kohta, nagu veebisaidil navigeerimine, õige kuvamine teie veebibrauseris või teie nõusoleku küsimine. Ilma nende veebitehnoloogiate ja küpsisteta meie veebisait ei tööta."
    },
    functional: {
        title: "Funktsionaalne",
        description: "Funktsionaalsed küpsised võimaldavad salvestada teavet, mis muudab veebisaidi välimust või käitumist. Näiteks teie eelistatud keel või piirkond."
    },
    statisic: {
        title: "Analüütika",
        description: "Soovime pidevalt parandada meie veebisaitide kasutatavust ja jõudlust. Selleks kasutame analüüsitehnoloogiaid (sealhulgas küpsiseid), mis mõõdavad ja hindavad anonüümselt, milliseid funktsioone ja sisu meie veebisaitidel kasutatakse, kuidas ja kui sageli. Selle alusel saame oma veebisaite kasutajatele paremaks muuta."
    },
    marketing: {
        title: "Turundus",
        description: "Kasutame valitud partnerite veebitehnoloogiaid (ka küpsiseid), et näidata teile sisu ja reklaame, mis on spetsiaalselt teie jaoks kohandatud veebisaitidel ja sotsiaalmeedias. See sisu valitakse ja kuvatakse vastavalt teie kasutuskäitumisele. Reklaami- või turundusküpsiseid kasutatakse külastajatele asjakohaste reklaamide ja turunduskampaaniate pakkumiseks. Need küpsised jälgivad külastajaid erinevatel veebisaitidel ja koguvad teavet isikupärastatud reklaamide esitamiseks."
    },
    security: {
        title: "Turvalisus",
        description: "Turvaküpsised aitavad tuvastada ja ennetada turvariske, avastada pettuseid ning kaitsta meie veebisaiti ja selle kasutajaid."
    },
    unclassified: {
        title: "Liigitamata",
        description: "Siin on loetletud küpsised, mida pole veel ühtegi kategooriasse liigitatud. Teeme koostööd nende üksikute küpsiste pakkujatega, et need liigitada."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "vasakus" : "paremas";
    window.__intaCmpLocalePayload = {
        slug: "et",
        cookieSettingsLabel: "Küpsiste seaded",
        showHideDetails: "Näita üksikasju",
        acceptLabel: "Nõustu",
        acceptShortLabel: "Nõustu",
        declineLabel: "Keeldu",
        saveSelectionLabel: "Salvesta seaded",
        settingsLabel: "Seaded",
        policyLinkLabel: "Meie privaatsus- ja küpsiste poliitika",
        bannerMessage: "Kõigi küpsiste aktsepteerimisega toetate " + document.domain + " parema lahenduse arendamist teile.</p><p>Valige, kas lubada ainult vajalikke küpsiseid või kõiki küpsiseid.",
        consentModeNotice: "Kasutame Google'i nõusolekurežiimi (täiustatud). Enne nõusoleku andmist ja ka siis, kui keeldute, saadavad selle veebisaidi Google'i sildid Google'ile endiselt küpsisteta pinge (nt et lehte vaadati), ilma teie seadmesse küpsiseid salvestamata või neid lugemata.",
        tcf: {
            "tcfNoticeIntro": "Teie nõusolekul salvestame {partners} seadmesse teavet ja/või pääseme sellele juurde, näiteks küpsistele, ning töötleme isikuandmeid, näiteks unikaalseid identifikaatoreid ja seadme saadetud standardteavet, järgmistel eesmärkidel:",
            "tcfNoticePartners": "meie ja meie partnerid",
            "tcfNoticePartnersCount": "meie ja meie {count} partnerit",
            "tcfNoticeChoices": "Mõned partnerid tuginevad nõusoleku asemel õigustatud huvile — saate sellele vastuväite esitada ning valida eesmärgi ja partneri kaupa jaotises „{details}“ › „{ads}“. Saate oma valikuid igal ajal privaatsusseadete ikooni kaudu muuta või tagasi võtta; need kehtivad ainult sellel veebisaidil.",
            "tcfNoticeVendorList": "Vaata meie partnereid",
            "tcfNoticeVendorListCount": "Vaata meie {count} partnerit",
            "tcfTabAds": "Reklaamiseaded",
            "tcfTabCookies": "Küpsised"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Sa oled kontrolli all</h3>"
            + "<p>Meie ja meie äripartnerid kasutame tehnoloogiaid, sealhulgas küpsiseid, et koguda teavet teie kohta erinevatel eesmärkidel, sealhulgas:</p>"
            + "<ol>"
            + "<li>Funktsionaalsus</li>"
            + "<li>Analüütika</li>"
            + "<li>Reklaam</li>"
            + "</ol>"
            + "<p>Klikkides \"Nõustu\", annate nõusoleku kõikidele nendele eesmärkidele. Samuti saate valida, millistele eesmärkidele te nõustute, märkides ruudud eesmärkide kõrval ja klõpsates \"Salvesta seaded\".</p>"
            + "<p>Te saate oma nõusoleku igal ajal tagasi võtta, klõpsates veebilehe alumises " + arrangeWord + " nurgas asuvale väikesele ikoonile.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International privatsuspoliitika</button>',
        categories: categories
    };
})();
