(function () {
    var categories = {
    saveSettings: "Avslå",
    necessary: {
        title: "Nødvendige",
        description: "Nødvendige webteknologier og informasjonskapsler gjør nettstedet vårt teknisk tilgjengelig og brukbart for deg. Dette gjelder grunnleggende funksjoner som navigasjon på nettstedet, riktig visning i nettleseren din eller forespørsel om samtykke. Uten disse webteknologiene og informasjonskapslene fungerer ikke nettstedet vårt."
    },
    functional: {
        title: "Funksjonell",
        description: "Funksjonelle informasjonskapsler gjør det mulig å lagre informasjon som endrer måten nettstedet vises eller fungerer på. For eksempel ditt foretrukne språk eller region."
    },
    statisic: {
        title: "Analyse",
        description: "Vi ønsker å forbedre brukervennligheten og ytelsen til nettstedene våre kontinuerlig. Derfor bruker vi analyse teknologier (inkludert informasjonskapsler) som måler og evaluerer pseudonymt hvilke funksjoner og innhold på nettstedene våre som brukes, hvordan og hvor ofte. På denne bakgrunn kan vi forbedre nettstedene våre for brukerne."
    },
    marketing: {
        title: "Markedsføring",
        description: "Vi bruker webteknologier (også informasjonskapsler) fra utvalgte partnere for å kunne vise deg innhold og annonser som er spesielt tilpasset deg på nettsteder og sosiale medier. Dette innholdet velges og vises basert på bruksatferden din. Annonse- eller markedsføringskapsler brukes til å gi besøkende relevante annonser og markedsføringskampanjer. Disse informasjonskapslene sporer besøkende på tvers av nettsteder og samler inn informasjon for å levere tilpassede annonser."
    },
    security: {
        title: "Sikkerhet",
        description: "Sikkerhetsinformasjonskapsler hjelper til med å identifisere og forhindre sikkerhetsrisikoer, oppdage svindelaktivitet og beskytte nettstedet vårt og dets brukere."
    },
    unclassified: {
        title: "Uklassifiserte",
        description: "Informasjonskapsler som ennå ikke er klassifisert i en kategori, er oppført her. Vi jobber med leverandørene av disse individuelle informasjonskapslene for å klassifisere dem."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "venstre" : "høyre";
    window.__intaCmpLocalePayload = {
        slug: "no",
        cookieSettingsLabel: "Informasjonskapselinnstillinger",
        showHideDetails: "Vis detaljer",
        acceptLabel: "Godta",
        acceptShortLabel: "Godta",
        declineLabel: "Avslå",
        saveSelectionLabel: "Lagre",
        settingsLabel: "Innstillinger",
        policyLinkLabel: "Vår personvern- og informasjonskapsler",
        bannerMessage: "Ved å akseptere alle informasjonskapsler støtter du " + document.domain + " i å utvikle en bedre løsning for deg.</p><p>Velg om du vil tillate bare nødvendige informasjonskapsler eller om du vil tillate alle informasjonskapsler.",
        consentModeNotice: "Vi bruker Google Consent Mode (avansert). Før du gir samtykke, og også hvis du avslår, sender Google-tagger på dette nettstedet fortsatt informasjonskapselfrie pinger til Google (f.eks. at en side ble vist), uten å lagre eller lese informasjonskapsler på enheten din.",
        tcf: {
            "tcfNoticeIntro": "Med ditt samtykke lagrer og/eller får {partners} tilgang til informasjon på en enhet, for eksempel informasjonskapsler, og behandler personopplysninger, for eksempel unike identifikatorer og standardinformasjon sendt av en enhet, for:",
            "tcfNoticePartners": "vi og våre partnere",
            "tcfNoticePartnersCount": "vi og våre {count} partnere",
            "tcfNoticeChoices": "Noen partnere bruker berettiget interesse i stedet for samtykke — du kan protestere mot det og velge per formål og per partner under «{details}» › «{ads}». Du kan når som helst endre eller trekke tilbake valgene dine via ikonet for personverninnstillinger; de gjelder bare for dette nettstedet.",
            "tcfNoticeVendorList": "Se våre partnere",
            "tcfNoticeVendorListCount": "Se våre {count} partnere",
            "tcfTabAds": "Annonseinnstillinger",
            "tcfTabCookies": "Informasjonskapsler"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Du har kontrollen</h3>"
            + "<p>Vi og våre forretningspartnere bruker teknologi, inkludert informasjonskapsler, for å samle inn informasjon om deg for ulike formål, inkludert:</p>"
            + "<ol>"
            + "<li>Funksjonell</li>"
            + "<li>Analyse</li>"
            + "<li>Markedsføring</li>"
            + "</ol>"
            + "<p>Ved å klikke på \"Godta\", gir du ditt samtykke til alle disse formålene. Du kan også velge å spesifisere formålene du samtykker til ved å krysse av i boksen ved siden av formålet og klikke på \"Lagre innstillinger\".</p>"
            + "<p>Du kan når som helst trekke tilbake ditt samtykke ved å klikke på det lille ikonet nederst " + arrangeWord + " hjørne av nettsiden.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International personvernpolicy</button>',
        categories: categories
    };
})();
