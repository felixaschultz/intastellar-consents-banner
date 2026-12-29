(function () {
    var categories = {
    saveSettings: "Hafna öllu",
    necessary: {
        title: "Nauðsynlegt",
        description: "Nauðsynleg vaftækni og vafrakökur eru mikilvæg til að gera vefsíðuna okkar aðgengilega og virka fyrir þig. Þær gera lykilaðgerðir mögulegar, svo sem flakk, rétta birtingu í vafranum þínum og stjórnun á samþykkisstillingum þínum. Án þessarar tækni og vafrakaka getur vefsíðan okkar ekki virkað sem skyldi."
    },
    functional: {
        title: "Virkni",
        description: "Virknivafrakökur gera okkur kleift að vista upplýsingar sem breyta útliti eða hegðun vefsíðunnar, svo sem æskilegt tungumál þitt eða svæði."
    },
    statisic: {
        title: "Greiningar",
        description: "Við leitumst stöðugt við að bæta notendaupplifun og afköst vefsíðunnar okkar. Til að ná því notum við greiningartækni (þar á meðal vafrakökur) sem mælir og metur, undir dulnefni, hvaða eiginleikar og efni vefsíðunnar okkar eru notuð, hvernig og hversu oft. Þessi gögn hjálpa okkur að bæta síðuna fyrir notendur."
    },
    marketing: {
        title: "Markaðssetning",
        description: "Við notum vaftækni (þar á meðal vafrakökur) frá traustum samstarfsaðilum til að birta þér efni og auglýsingar sem eru sérsniðnar fyrir þig á vefsíðum og samfélagsmiðlum. Þetta efni er valið og birt út frá vafrahegðun þinni. Auglýsinga- og markaðsvafrakökur eru notaðar til að sýna viðeigandi auglýsingar og herferðir, rekja gesti milli vefsvæða og safna upplýsingum til að birta persónusniðnar auglýsingar."
    },
    security: {
        title: "Öryggi",
        description: "Öryggisvafrakökur hjálpa til við að greina og koma í veg fyrir öryggisáhættu, uppgötva sviksamlega starfsemi og vernda vefsíðu okkar og notendur hennar."
    },
    unclassified: {
        title: "Óflokkað",
        description: "Vafrakökur sem enn hefur ekki verið úthlutað í flokk eru taldar upp hér. Við vinnum með veitendum þessara einstöku vafrakaka til að flokka þær."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "vinstra" : "hægra";
    window.__intaCmpLocalePayload = {
        slug: "is",
        cookieSettingsLabel: "Vafrakökustillingar",
        showHideDetails: "Sýna nánar",
        acceptLabel: "Samþykkja",
        acceptShortLabel: "Samþykkja",
        declineLabel: "Hafna öllu",
        saveSelectionLabel: "Vista stillingar",
        settingsLabel: "Stillingar",
        policyLinkLabel: "Persónuverndar- og vafrakökustefna okkar",
        bannerMessage: "Með því að samþykkja allar vafrakökur styður þú " + document.domain + " við að þróa betri lausn fyrir þig.</p><p>Veldu hvort þú vilt aðeins leyfa nauðsynlegar vafrakökur eða leyfa allar vafrakökur.",
        consentModeNotice: "Við notum samþykkisham Google (ítarlegan). Áður en þú veitir samþykki, og jafnvel þótt þú hafnir, senda Google-merki á þessari vefsíðu áfram vafrakökulaus ping til Google (t.d. að síða hafi verið skoðuð), án þess að vista eða lesa vafrakökur á tækinu þínu.",
        tcf: {
            "tcfNoticeIntro": "Með samþykki þínu geymum {partners} og/eða fáum aðgang að upplýsingum í tæki, svo sem vafrakökum, og vinnum persónuupplýsingar, svo sem einkvæm auðkenni og staðlaðar upplýsingar sem tæki sendir, í eftirfarandi tilgangi:",
            "tcfNoticePartners": "við og samstarfsaðilar okkar",
            "tcfNoticePartnersCount": "við og {count} samstarfsaðilar okkar",
            "tcfNoticeChoices": "Sumir samstarfsaðilar byggja á lögmætum hagsmunum í stað samþykkis — þú getur andmælt því og valið eftir tilgangi og samstarfsaðila undir „{details}“ › „{ads}“. Þú getur hvenær sem er breytt eða afturkallað val þitt með tákni persónuverndarstillinga; það gildir aðeins fyrir þessa vefsíðu.",
            "tcfNoticeVendorList": "Sjá samstarfsaðila okkar",
            "tcfNoticeVendorListCount": "Sjá {count} samstarfsaðila okkar",
            "tcfTabAds": "Auglýsingastillingar",
            "tcfTabCookies": "Vafrakökur"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Þú hefur stjórnina</h3>"
            + "<p>Við og traustir samstarfsaðilar okkar notum tækni, svo sem vafrakökur, til að safna upplýsingum í ýmsum tilgangi, þar á meðal:</p>"
            + "<ol>"
            + "<li>Virkni</li>"
            + "<li>Greiningar</li>"
            + "<li>Markaðssetning</li>"
            + "</ol>"
            + "<p>Með því að smella á 'Samþykkja' samþykkir þú alla þessa tilgangi. Að öðrum kosti geturðu valið tiltekna tilgangi sem þú samþykkir með því að haka við reitina og smella á 'Vista stillingar'.</p>"
            + "<p>Þú getur afturkallað samþykki þitt hvenær sem er með því að smella á litla táknið neðst " + arrangeWord + " á vefsíðunni.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Persónuverndarstefna Intastellar Solutions, International</button>',
        categories: categories
    };
})();
