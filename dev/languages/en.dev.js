(function () {
    var categories = {
    saveSettings: "Decline All",
    necessary: {
        title: "Necessary",
        description: "Required web technologies and cookies are essential for making our website accessible and functional for you. They enable key features, such as navigation, proper display in your browser, and managing your consent preferences. Without these technologies and cookies, our website cannot function properly."
    },
    functional: {
        title: "Functional",
        description: "Functional cookies allow us to store information that alters how the website appears or behaves, such as your preferred language or region."
    },
    statisic: {
        title: "Analytics",
        description: "We strive to continuously enhance the user experience and performance of our website. To achieve this, we use analytical technologies (including cookies) that pseudonymously track and assess how, when, and which features and content of our website are used. This data helps us improve our site for users."
    },
    marketing: {
        title: "Marketing",
        description: "We use web technologies (including cookies) from trusted partners to deliver content and advertisements tailored specifically to you on websites and social media platforms. This content is selected and displayed based on your browsing behavior. Advertising and marketing cookies are used to show relevant ads and campaigns, tracking visitors across sites and gathering information to present personalized advertisements."
    },
    security: {
        title: "Security",
        description: "Security cookies help identify and prevent security risks, detect fraudulent activity, and protect our website and its users."
    },
    unclassified: {
        title: "Unclassified",
        description: "Cookies that have not yet been classified into a category are listed here. We are working with the providers of these individual cookies to classify them."
    },
    legitimateInterest: {
        title: "Legitimate interest",
        description: "These services run without your consent because we have a legitimate interest in them. They don't store or read anything on your device. You can object to each one; it then stays off from your next page view.",
        allowedLabel: "Allowed"
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "left" : "right";
    window.__intaCmpLocalePayload = {
        slug: "en",
        cookieSettingsLabel: "Cookie Settings",
        showHideDetails: "Show details",
        acceptLabel: "Accept",
        acceptShortLabel: "Accept",
        declineLabel: "Decline All",
        saveSelectionLabel: "Save settings",
        settingsLabel: "Settings",
        policyLinkLabel: "Our Privacy and cookie Policy",
        bannerMessage: "By accepting all cookies, you support " + document.domain + " in developing a better solution for you. </p><p> Select whether you want to allow only the necessary cookies or whether you want to allow all cookies.",
        consentModeNotice: "We use Google Consent Mode (advanced). Before you give consent, and even if you decline, Google tags on this website still send cookieless pings to Google (for example, that a page was viewed), without setting or reading cookies on your device.",
        tcf: {
            "tcfNoticeIntro": "With your consent, {partners} store and/or access information on a device, such as cookies, and process personal data, such as unique identifiers and standard information sent by a device, for:",
            "tcfNoticePartners": "we and our partners",
            "tcfNoticePartnersCount": "we and our {count} partners",
            "tcfNoticeChoices": "Some partners rely on legitimate interest instead of consent — you can object to that, and choose per purpose and per partner, under “{details}” › “{ads}”. You can change or withdraw your choices at any time via the privacy settings icon; they apply to this website only.",
            "tcfNoticeVendorList": "See our partners",
            "tcfNoticeVendorListCount": "See our {count} partners",
            "tcfTabAds": "Ads settings",
            "tcfTabCookies": "Cookies"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">You're in control</h3>"
            + "<p>We and our trusted partners use technologies, such as cookies, to collect information for various purposes, including:</p>"
            + "<ol>"
            + "<li>Functionality</li>"
            + "<li>Analytics</li>"
            + "<li>Advertising</li>"
            + "</ol>"
            + "<p>By clicking 'Accept', you consent to all of these purposes. Alternatively, you can select the specific purposes you agree to by ticking the checkboxes and clicking 'Save Settings'.</p>"
            + "<p>You can withdraw your consent at any time by clicking the small icon in the bottom " + arrangeWord + " corner of the website.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International privacy policy</button>',
        categories: categories
    };
})();
