(function () {
    var categories = {
    saveSettings: "Respinge tot",
    necessary: {
        title: "Necesare",
        description: "Tehnologiile web și cookie-urile necesare sunt esențiale pentru a face site-ul nostru accesibil și funcțional pentru dvs. Acestea permit funcții esențiale, precum navigarea, afișarea corectă în browser și gestionarea preferințelor dvs. de consimțământ. Fără aceste tehnologii și cookie-uri, site-ul nostru nu poate funcționa corect."
    },
    functional: {
        title: "Funcționale",
        description: "Cookie-urile funcționale ne permit să stocăm informații care modifică modul în care arată sau se comportă site-ul, cum ar fi limba sau regiunea preferată."
    },
    statisic: {
        title: "Analitice",
        description: "Ne străduim să îmbunătățim continuu experiența utilizatorilor și performanța site-ului nostru. Pentru a realiza acest lucru, folosim tehnologii analitice (inclusiv cookie-uri) care măsoară și evaluează în mod pseudonim ce funcții și conținut ale site-ului nostru sunt utilizate, cum și cât de des. Aceste date ne ajută să îmbunătățim site-ul pentru utilizatori."
    },
    marketing: {
        title: "Marketing",
        description: "Folosim tehnologii web (inclusiv cookie-uri) de la parteneri de încredere pentru a livra conținut și reclame adaptate special pentru dvs. pe site-uri web și platforme de socializare. Acest conținut este selectat și afișat în funcție de comportamentul dvs. de navigare. Cookie-urile de publicitate și marketing sunt utilizate pentru a afișa reclame și campanii relevante, pentru a urmări vizitatorii pe diferite site-uri și pentru a colecta informații în vederea afișării de reclame personalizate."
    },
    security: {
        title: "Securitate",
        description: "Cookie-urile de securitate ajută la identificarea și prevenirea riscurilor de securitate, la detectarea activităților frauduloase și la protejarea site-ului nostru și a utilizatorilor acestuia."
    },
    unclassified: {
        title: "Neclasificate",
        description: "Cookie-urile care nu au fost încă încadrate într-o categorie sunt enumerate aici. Colaborăm cu furnizorii acestor cookie-uri individuale pentru a le clasifica."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "stânga" : "dreapta";
    window.__intaCmpLocalePayload = {
        slug: "ro",
        cookieSettingsLabel: "Setări cookie-uri",
        showHideDetails: "Afișează detalii",
        acceptLabel: "Acceptă",
        acceptShortLabel: "Acceptă",
        declineLabel: "Respinge tot",
        saveSelectionLabel: "Salvează setările",
        settingsLabel: "Setări",
        policyLinkLabel: "Politica noastră de confidențialitate și cookie-uri",
        bannerMessage: "Acceptând toate cookie-urile, susțineți " + document.domain + " în dezvoltarea unei soluții mai bune pentru dvs.</p><p>Alegeți dacă doriți să permiteți doar cookie-urile necesare sau să permiteți toate cookie-urile.",
        consentModeNotice: "Folosim modul de consimțământ Google (avansat). Înainte de a vă da consimțământul, și chiar dacă refuzați, etichetele Google de pe acest site continuă să trimită către Google ping-uri fără cookie-uri (de exemplu, că a fost vizualizată o pagină), fără a plasa sau citi cookie-uri pe dispozitivul dumneavoastră.",
        tcf: {
            "tcfNoticeIntro": "Cu consimțământul dumneavoastră, {partners} stocăm și/sau accesăm informații pe un dispozitiv, cum ar fi cookie-uri, și prelucrăm date cu caracter personal, cum ar fi identificatori unici și informații standard trimise de un dispozitiv, pentru:",
            "tcfNoticePartners": "noi și partenerii noștri",
            "tcfNoticePartnersCount": "noi și cei {count} parteneri ai noștri",
            "tcfNoticeChoices": "Unii parteneri se bazează pe interesul legitim în locul consimțământului — vă puteți opune acestui lucru și puteți alege pentru fiecare scop și fiecare partener în „{details}” › „{ads}”. Vă puteți modifica sau retrage alegerile în orice moment prin pictograma setărilor de confidențialitate; acestea se aplică doar acestui site.",
            "tcfNoticeVendorList": "Vedeți partenerii noștri",
            "tcfNoticeVendorListCount": "Vedeți cei {count} parteneri ai noștri",
            "tcfTabAds": "Setări pentru reclame",
            "tcfTabCookies": "Cookie-uri"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Dețineți controlul</h3>"
            + "<p>Noi și partenerii noștri de încredere folosim tehnologii, precum cookie-urile, pentru a colecta informații în diverse scopuri, printre care:</p>"
            + "<ol>"
            + "<li>Funcționale</li>"
            + "<li>Analitice</li>"
            + "<li>Marketing</li>"
            + "</ol>"
            + "<p>Făcând clic pe „Acceptă”, vă dați consimțământul pentru toate aceste scopuri. Alternativ, puteți selecta scopurile specifice cu care sunteți de acord, bifând casetele și făcând clic pe „Salvează setările”.</p>"
            + "<p>Vă puteți retrage consimțământul în orice moment făcând clic pe pictograma mică din colțul din " + arrangeWord + " jos al site-ului.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Politica de confidențialitate Intastellar Solutions, International</button>',
        categories: categories
    };
})();
