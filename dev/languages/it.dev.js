(function () {
    var categories = {
    saveSettings: "Rifiuta",
    necessary: {
        title: "Necessario",
        description: "Le tecnologie web e i cookie necessari rendono il nostro sito web tecnicamente accessibile e utilizzabile per te. Questo si applica a funzionalità di base fondamentali come la navigazione sul sito web, la visualizzazione corretta nel tuo browser Internet o la richiesta del tuo consenso. Senza queste tecnologie web e cookie, il nostro sito web non funziona."
    },
    functional: {
        title: "Funzionale",
        description: "I cookie funzionali consentono di salvare informazioni che modificano l'aspetto o il comportamento del sito web. Ad esempio, la tua lingua o regione preferita."
    },
    statisic: {
        title: "Analitica",
        description: "Vogliamo migliorare costantemente l'usabilità e le prestazioni dei nostri siti web. Per questo motivo utilizziamo tecnologie di analisi (compresi i cookie) che misurano e valutano in modo pseudonimo quali funzioni e contenuti dei nostri siti web vengono utilizzati, come e con quale frequenza. Su questa base possiamo migliorare i nostri siti web per gli utenti."
    },
    marketing: {
        title: "Marketing",
        description: "Utilizziamo tecnologie web (anche cookie) da partner selezionati per poterti mostrare contenuti e pubblicità appositamente studiati per te su siti web e social media. Questi contenuti vengono selezionati e visualizzati in base al tuo comportamento d'uso. I cookie pubblicitari o di marketing vengono utilizzati per fornire ai visitatori annunci e campagne di marketing pertinenti. Questi cookie tracciano i visitatori tra i siti web e raccolgono informazioni per fornire annunci personalizzati."
    },
    security: {
        title: "Sicurezza",
        description: "I cookie di sicurezza aiutano a identificare e prevenire rischi per la sicurezza, rilevare attività fraudolente e proteggere il nostro sito web e i suoi utenti."
    },
    unclassified: {
        title: "Non classificati",
        description: "I cookie che non sono ancora stati classificati in una categoria sono elencati qui. Stiamo collaborando con i fornitori di questi singoli cookie per classificarli."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "sinistra" : "destra";
    window.__intaCmpLocalePayload = {
        slug: "it",
        cookieSettingsLabel: "Impostazioni dei cookie",
        showHideDetails: "Mostra dettagli",
        acceptLabel: "Accetta",
        acceptShortLabel: "Accetta",
        declineLabel: "Rifiuta",
        saveSelectionLabel: "Salva",
        settingsLabel: "Impostazioni",
        policyLinkLabel: "La nostra politica sulla privacy e sui cookie",
        bannerMessage: "Accettando tutti i cookie, supporti " + document.domain + " nello sviluppo di una soluzione migliore per te.</p><p>Scegli se vuoi consentire solo i cookie necessari o se vuoi consentire tutti i cookie.",
        consentModeNotice: "Utilizziamo la modalità di consenso di Google (avanzata). Prima che tu dia il consenso, e anche se lo rifiuti, i tag Google di questo sito continuano a inviare a Google ping senza cookie (ad esempio, che una pagina è stata visualizzata), senza installare o leggere cookie sul tuo dispositivo.",
        tcf: {
            "tcfNoticeIntro": "Con il tuo consenso, {partners} archiviamo e/o accediamo a informazioni su un dispositivo, come i cookie, e trattiamo dati personali, come identificatori univoci e informazioni standard inviate da un dispositivo, per:",
            "tcfNoticePartners": "noi e i nostri partner",
            "tcfNoticePartnersCount": "noi e i nostri {count} partner",
            "tcfNoticeChoices": "Alcuni partner si basano sul legittimo interesse anziché sul consenso: puoi opporti e scegliere per finalità e per partner in «{details}» › «{ads}». Puoi modificare o revocare le tue scelte in qualsiasi momento tramite l'icona delle impostazioni sulla privacy; si applicano solo a questo sito.",
            "tcfNoticeVendorList": "Vedi i nostri partner",
            "tcfNoticeVendorListCount": "Vedi i nostri {count} partner",
            "tcfTabAds": "Impostazioni pubblicitarie",
            "tcfTabCookies": "Cookie"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Sei al comando</h3>"
            + "<p>Noi e i nostri partner commerciali utilizziamo tecnologie, tra cui i cookie, per raccogliere informazioni su di te per vari scopi, tra cui:</p>"
            + "<ol>"
            + "<li>Funzionale</li>"
            + "<li>Analitica</li>"
            + "<li>Pubblicità</li>"
            + "</ol>"
            + "<p>Cliccando su \"Accetta\", dai il tuo consenso per tutti questi scopi. Puoi anche decidere a quali scopi acconsentire spuntando la casella accanto allo scopo e cliccando su \"Salva impostazioni\".</p>"
            + "<p>Puoi revocare il tuo consenso in qualsiasi momento cliccando sull'icona in basso a sinistra del sito web.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International privacy policy</button>',
        categories: categories
    };
})();
