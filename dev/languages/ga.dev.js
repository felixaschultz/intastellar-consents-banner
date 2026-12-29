(function () {
    var categories = {
    saveSettings: "Diúltaigh do Chách",
    necessary: {
        title: "Riachtanach",
        description: "Tá teicneolaíochtaí gréasáin agus fianáin riachtanacha ríthábhachtach chun ár suíomh gréasáin a dhéanamh inrochtana agus feidhmiúil duitse. Cumasaíonn siad gnéithe lárnacha, mar shampla nascleanúint, taispeáint chruinn i do bhrabhsálaí, agus bainistiú do roghanna toilithe. Gan na teicneolaíochtaí agus na fianáin seo, ní féidir lenár suíomh gréasáin feidhmiú i gceart."
    },
    functional: {
        title: "Feidhmiúil",
        description: "Ligeann fianáin fheidhmiúla dúinn faisnéis a stóráil a athraíonn cuma nó iompar an tsuímh ghréasáin, cosúil le do rogha teanga nó réigiún."
    },
    statisic: {
        title: "Anailísíocht",
        description: "Táimid ag iarraidh eispéireas an úsáideora agus feidhmíocht ár suímh ghréasáin a fheabhsú go leanúnach. Chun é seo a bhaint amach, úsáidimid teicneolaíochtaí anailísíochta (lena n-áirítear fianáin) a thomhaiseann agus a mheasúnaíonn go anaithnid cé na gnéithe agus an t-ábhar dár suíomh gréasáin a úsáidtear, conas, agus cé chomh minic. Cuidíonn na sonraí seo linn ár suíomh a fheabhsú do na húsáideoirí."
    },
    marketing: {
        title: "Margaíocht",
        description: "Úsáidimid teicneolaíochtaí gréasáin (lena n-áirítear fianáin) ó chomhpháirtithe iontaofa chun ábhar agus fógraí atá curtha in oiriúint go sonrach duitse a sholáthar ar shuímh ghréasáin agus ar ardáin na meán sóisialta. Roghnaítear agus taispeántar an t-ábhar seo bunaithe ar d'iompar brabhsála. Úsáidtear fianáin fógraíochta agus margaíochta chun fógraí agus feachtais ábhartha a thaispeáint, chun cuairteoirí a rianú thar shuímh éagsúla, agus chun faisnéis a bhailiú chun fógraí pearsantaithe a chur i láthair."
    },
    security: {
        title: "Slándáil",
        description: "Cuidíonn fianáin slándála le rioscaí slándála a aithint agus a chosc, gníomhaíocht chalaoiseach a bhrath, agus ár suíomh gréasáin agus a úsáideoirí a chosaint."
    },
    unclassified: {
        title: "Neamhaicmithe",
        description: "Liostaítear anseo fianáin nár aicmíodh fós i gcatagóir. Táimid ag obair le soláthraithe na bhfianán aonair seo chun iad a aicmiú."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "clé" : "deis";
    window.__intaCmpLocalePayload = {
        slug: "ga",
        cookieSettingsLabel: "Socruithe Fianán",
        showHideDetails: "Taispeáin sonraí",
        acceptLabel: "Glac Leis",
        acceptShortLabel: "Glac Leis",
        declineLabel: "Diúltaigh do Chách",
        saveSelectionLabel: "Sábháil socruithe",
        settingsLabel: "Socruithe",
        policyLinkLabel: "Ár mBeartas Príobháideachais agus Fianán",
        bannerMessage: "Trí gach fianán a ghlacadh, tacaíonn tú le " + document.domain + " i bhforbairt réiteach níos fearr duitse.</p><p>Roghnaigh ar mhaith leat na fianáin riachtanacha amháin a cheadú nó gach fianán a cheadú.",
        consentModeNotice: "Úsáidimid Mód Toilithe Google (casta). Sula dtugann tú toiliú, agus fiú má dhiúltaíonn tú, seolann clibeanna Google ar an suíomh gréasáin seo pinganna gan fianáin chuig Google fós (mar shampla, gur breathnaíodh ar leathanach), gan fianáin a shocrú ná a léamh ar do ghléas.",
        tcf: {
            "tcfNoticeIntro": "Le do thoiliú, stórálann {partners} faisnéis ar ghléas agus/nó faigheann siad rochtain uirthi, amhail fianáin, agus próiseálann siad sonraí pearsanta, amhail aitheantóirí uathúla agus faisnéis chaighdeánach a sheolann gléas, chun na gcríoch seo:",
            "tcfNoticePartners": "muid féin agus ár gcomhpháirtithe",
            "tcfNoticePartnersCount": "muid féin agus ár {count} comhpháirtí",
            "tcfNoticeChoices": "Bíonn roinnt comhpháirtithe ag brath ar leas dlisteanach in ionad toilithe — is féidir leat agóid a dhéanamh i gcoinne sin agus roghnú de réir cuspóra agus de réir comhpháirtí faoi “{details}” › “{ads}”. Is féidir leat do roghanna a athrú nó a tharraingt siar ag am ar bith tríd an deilbhín socruithe príobháideachais; ní bhaineann siad ach leis an suíomh gréasáin seo.",
            "tcfNoticeVendorList": "Féach ar ár gcomhpháirtithe",
            "tcfNoticeVendorListCount": "Féach ar ár {count} comhpháirtí",
            "tcfTabAds": "Socruithe fógraí",
            "tcfTabCookies": "Fianáin"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Tá an smacht agatsa</h3>"
            + "<p>Úsáidimid féin agus ár gcomhpháirtithe iontaofa teicneolaíochtaí, mar fhianáin, chun faisnéis a bhailiú chun críocha éagsúla, ina measc:</p>"
            + "<ol>"
            + "<li>Feidhmiúil</li>"
            + "<li>Anailísíocht</li>"
            + "<li>Margaíocht</li>"
            + "</ol>"
            + "<p>Trí chliceáil ar 'Glac Leis', tugann tú toiliú do na críocha seo go léir. Nó, is féidir leat na críocha sonracha lena n-aontaíonn tú a roghnú trí na boscaí seiceála a mharcáil agus cliceáil ar 'Sábháil Socruithe'.</p>"
            + "<p>Is féidir leat do thoiliú a tharraingt siar am ar bith trí chliceáil ar an deilbhín beag sa chúinne " + arrangeWord + " íochtair den suíomh gréasáin.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Beartas príobháideachais Intastellar Solutions, International</button>',
        categories: categories
    };
})();
