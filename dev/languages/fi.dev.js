(function () {
    var categories = {
    saveSettings: "Hylätä",
    necessary: {
        title: "Välttämätön",
        description: "Välttämättömät verkkoteknologiat ja evästeet tekevät verkkosivustostamme teknisesti saavutettavan ja käyttökelpoisen sinulle. Tämä koskee perustavanlaatuisia perustoimintoja, kuten sivuston navigointia, oikeaa näyttöä Internet-selaimessasi tai suostumuksesi pyytämistä. Ilman näitä verkkoteknologioita ja evästeitä verkkosivustomme ei toimi."
    },
    functional: {
        title: "Toiminnallinen",
        description: "Toiminnalliset evästeet mahdollistavat tietojen tallentamisen, jotka muuttavat sivuston ulkonäköä tai toimintaa. Esimerkiksi suosikkikieli tai alue."
    },
    statisic: {
        title: "Analytiikka",
        description: "Haluamme jatkuvasti parantaa verkkosivustojemme käytettävyyttä ja suorituskykyä. Tätä varten käytämme analyysitekniikoita (mukaan lukien evästeet), jotka mittaavat ja arvioivat pseudonyymisti, mitä sivustojemme toimintoja ja sisältöjä käytetään, miten ja kuinka usein. Tällä perusteella voimme parantaa sivustoja käyttäjille."
    },
    marketing: {
        title: "Markkinointi",
        description: "Käytämme valittujen kumppaneiden web-tekniikoita (myös evästeitä) voidaksemme näyttää sinulle sisältöä ja mainoksia, jotka on räätälöity sinulle erityisesti verkkosivustoilla ja sosiaalisissa medioissa. Tämä sisältö valitaan ja näytetään käyttäytymisesi perusteella. Mainos- tai markkinointievästeitä käytetään tarjoamaan vierailijoille relevantteja mainoksia ja markkinointikampanjoita. Nämä evästeet seuraavat vierailijoita sivustoilla ja keräävät tietoja räätälöityjen mainosten tarjoamiseksi."
    },
    security: {
        title: "Turvallisuus",
        description: "Turvaevästeet auttavat tunnistamaan ja estämään turvallisuusriskejä, havaitsemaan petollista toimintaa ja suojaamaan verkkosivustoamme ja sen käyttäjiä."
    },
    unclassified: {
        title: "Luokittelemattomat",
        description: "Tässä luetellaan evästeet, joita ei ole vielä luokiteltu mihinkään kategoriaan. Teemme yhteistyötä näiden yksittäisten evästeiden tarjoajien kanssa niiden luokittelemiseksi."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "vasen" : "oikea";
    window.__intaCmpLocalePayload = {
        slug: "fi",
        cookieSettingsLabel: "Evästeasetukset",
        showHideDetails: "Näytä tiedot",
        acceptLabel: "Hyväksy",
        acceptShortLabel: "Hyväksy",
        declineLabel: "Hylkää",
        saveSelectionLabel: "Tallenna",
        settingsLabel: "Asetukset",
        policyLinkLabel: "Tietosuojakäytäntömme ja evästekäytäntömme",
        bannerMessage: "Hyväksymällä kaikki evästeet tuet " + document.domain + " paremman ratkaisun kehittämisessä sinulle.</p><p>Valitse, haluatko sallia vain välttämättömät evästeet vai haluatko sallia kaikki evästeet.",
        consentModeNotice: "Käytämme Google Consent Modea (laajennettu). Ennen kuin annat suostumuksesi, ja myös jos kieltäydyt, tämän sivuston Google-tagit lähettävät edelleen evästeettömiä pingejä Googlelle (esim. että sivua katsottiin) tallentamatta tai lukematta evästeitä laitteeltasi.",
        tcf: {
            "tcfNoticeIntro": "Suostumuksellasi {partners} tallennamme tietoja laitteelle ja/tai käytämme niitä, kuten evästeitä, ja käsittelemme henkilötietoja, kuten yksilöllisiä tunnisteita ja laitteen lähettämiä vakiotietoja, seuraaviin tarkoituksiin:",
            "tcfNoticePartners": "me ja kumppanimme",
            "tcfNoticePartnersCount": "me ja {count} kumppaniamme",
            "tcfNoticeChoices": "Jotkin kumppanit perustavat käsittelyn oikeutettuun etuun suostumuksen sijaan — voit vastustaa sitä ja valita tarkoituskohtaisesti ja kumppanikohtaisesti kohdassa ”{details}” › ”{ads}”. Voit muuttaa tai peruuttaa valintasi milloin tahansa tietosuoja-asetusten kuvakkeen kautta; ne koskevat vain tätä sivustoa.",
            "tcfNoticeVendorList": "Katso kumppanimme",
            "tcfNoticeVendorListCount": "Katso {count} kumppaniamme",
            "tcfTabAds": "Mainosasetukset",
            "tcfTabCookies": "Evästeet"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Olet ohjaimissa</h3>"
            + "<p>Me ja liikekumppanimme käytämme teknologioita, mukaan lukien evästeet, kerätäksemme tietoja sinusta eri tarkoituksiin, mukaan lukien:</p>"
            + "<ol>"
            + "<li>Toiminnallinen</li>"
            + "<li>Analytiikka</li>"
            + "<li>Mainonta</li>"
            + "</ol>"
            + "<p>Klikkaamalla \"Hyväksy\" annat suostumuksesi kaikkiin näihin tarkoituksiin. Voit myös valita, mihin tarkoituksiin suostut valitsemalla ruudun tarkoituksen vieressä ja napsauttamalla \"Tallenna asetukset\".</p>"
            + "<p>Voit peruuttaa suostumuksesi milloin tahansa napsauttamalla sivuston alareunan pientä kuvaketta " + arrangeWord + " kulma.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International tietosuojakäytäntö</button>',
        categories: categories
    };
})();
