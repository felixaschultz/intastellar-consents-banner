(function () {
    var categories = {
    saveSettings: "Refuser",
    necessary: {
        title: "Nécessaire",
        description: "Les technologies web et les cookies nécessaires rendent notre site web techniquement accessible et utilisable pour vous. Cela s'applique aux fonctionnalités de base fondamentales telles que la navigation sur le site web, l'affichage correct dans votre navigateur Internet ou la demande de votre consentement. Sans ces technologies web et cookies, notre site web ne fonctionne pas."
    },
    functional: {
        title: "Fonctionnel",
        description: "Les cookies fonctionnels permettent de stocker des informations qui modifient l'apparence ou le comportement du site web. Par exemple, votre langue ou région préférée."
    },
    statisic: {
        title: "Analytique",
        description: "Nous voulons letamment améliorer la convivialité et les performances de nos sites web. Pour cette raison, nous utilisons des technologies d'analyse (y compris des cookies) qui mesurent et évaluent de manière pseudonyme quelles fonctions et quels contenus de nos sites web sont utilisés, comment et à quelle fréquence. Sur cette base, nous pouvons améliorer nos sites web pour les utilisateurs."
    },
    marketing: {
        title: "Marketing",
        description: "Nous utilisons des technologies web (également des cookies) de partenaires sélectionnés pour pouvoir vous montrer du contenu et de la publicité spécialement adaptés à vous sur des sites web et des réseaux sociaux. Ce contenu est sélectionné et affiché sur la base de votre comportement d'utilisation. Les cookies publicitaires ou de marketing sont utilisés pour fournir aux visiteurs des annonces et des campagnes marketing pertinentes. Ces cookies suivent les visiteurs à travers les sites web et collectent des informations pour fournir des annonces personnalisées."
    },
    security: {
        title: "Sécurité",
        description: "Les cookies de sécurité aident à identifier et à prévenir les risques de sécurité, à détecter les activités frauduleuses et à protéger notre site web et ses utilisateurs."
    },
    unclassified: {
        title: "Non classés",
        description: "Les cookies qui n'ont pas encore été classés dans une catégorie sont répertoriés ici. Nous travaillons avec les fournisseurs de ces cookies individuels pour les classer."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "gauche" : "droite";
    window.__intaCmpLocalePayload = {
        slug: "fr",
        cookieSettingsLabel: "Paramètres des cookies",
        showHideDetails: "Afficher les détails",
        acceptLabel: "Accepter",
        acceptShortLabel: "Accepter",
        declineLabel: "Refuser",
        saveSelectionLabel: "Enregistrer",
        settingsLabel: "Paramètres",
        policyLinkLabel: "Notre politique de confidentialité et de cookies",
        bannerMessage: "En acceptant tous les cookies, vous soutenez " + document.domain + " dans le développement d'une meilleure solution pour vous.</p><p>Sélectionnez si vous souhaitez autoriser uniquement les cookies nécessaires ou si vous souhaitez autoriser tous les cookies.",
        consentModeNotice: "Nous utilisons le mode de consentement Google (avancé). Avant que vous ne donniez votre consentement, et même si vous refusez, les balises Google de ce site continuent d'envoyer à Google des pings sans cookies (par exemple, qu'une page a été consultée), sans déposer ni lire de cookies sur votre appareil.",
        tcf: {
            "tcfNoticeIntro": "Avec votre consentement, {partners} stockons et/ou accédons à des informations sur un appareil, telles que des cookies, et traitons des données personnelles, telles que des identifiants uniques et des informations standard envoyées par un appareil, pour :",
            "tcfNoticePartners": "nous et nos partenaires",
            "tcfNoticePartnersCount": "nous et nos {count} partenaires",
            "tcfNoticeChoices": "Certains partenaires s'appuient sur l'intérêt légitime plutôt que sur le consentement — vous pouvez vous y opposer et choisir par finalité et par partenaire sous « {details} » › « {ads} ». Vous pouvez modifier ou retirer vos choix à tout moment via l'icône des paramètres de confidentialité ; ils s'appliquent uniquement à ce site.",
            "tcfNoticeVendorList": "Voir nos partenaires",
            "tcfNoticeVendorListCount": "Voir nos {count} partenaires",
            "tcfTabAds": "Paramètres publicitaires",
            "tcfTabCookies": "Cookies"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Vous êtes aux commandes</h3>"
            + "<p>Nous et nos partenaires commerciaux utilisons des technologies, y compris des cookies, pour collecter des informations vous concernant à diverses fins, notamment:</p>"
            + "<ol>"
            + "<li>Fonctionnel</li>"
            + "<li>Analytique</li>"
            + "<li>Publicité</li>"
            + "</ol>"
            + "<p>En cliquant sur \"Accepter\", vous donnez votre consentement pour tous ces objectifs. Vous pouvez également choisir de spécifier les objectifs auxquels vous consentez en cochant la case à côté de l'objectif et en cliquant sur \"Enregistrer les paramètres\".</p>"
            + "<p>Vous pouvez retirer votre consentement à tout moment en cliquant sur le petit icône en bas à gauche du site web.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International politique de confidentialité</button>',
        categories: categories
    };
})();
