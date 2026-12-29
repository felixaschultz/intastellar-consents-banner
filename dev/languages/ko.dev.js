(function () {
    var categories = {
    saveSettings: "거부",
    necessary: {
        title: "필수",
        description: "필수 웹 기술과 쿠키는 웹사이트를 기술적으로 접근 가능하고 사용 가능하게 만듭니다. 이는 웹사이트 탐색, 인터넷 브라우저에서 올바르게 표시 또는 동의 요청과 같은 기본 기능에 적용됩니다. 이러한 웹 기술과 쿠키가 없으면 웹사이트가 작동하지 않습니다."
    },
    functional: {
        title: "기능적",
        description: "기능적 쿠키는 웹사이트의 모양이나 동작을 변경하는 정보를 저장할 수 있습니다. 예를 들어, 선호하는 언어나 지역입니다."
    },
    statisic: {
        title: "분석",
        description: "우리는 웹사이트의 사용 편의성과 성능을 지속적으로 개선하고자 합니다. 이를 위해 분석 기술(쿠키 포함)을 사용하여 웹사이트의 어떤 기능과 콘텐츠가 어떻게, 얼마나 자주 사용되는지를 익명으로 측정하고 평가합니다. 이를 바탕으로 사용자에게 더 나은 웹사이트를 제공할 수 있습니다."
    },
    marketing: {
        title: "마케팅",
        description: "우리는 선택된 파트너의 웹 기술(쿠키 포함)을 사용하여 웹사이트와 소셜 미디어에서 귀하에게 맞춤형 콘텐츠와 광고를 표시합니다. 이 콘텐츠는 귀하의 사용 행동에 따라 선택되고 표시됩니다. 광고 또는 마케팅 쿠키는 방문자에게 관련 광고와 마케팅 캠페인을 제공하는 데 사용됩니다. 이러한 쿠키는 다양한 웹사이트에서 방문자를 추적하고 개인화된 광고를 제공하기 위해 정보를 수집합니다."
    },
    security: {
        title: "보안",
        description: "보안 쿠키는 보안 위험을 식별하고 예방하며, 부정 행위를 탐지하고, 당사 웹사이트와 사용자를 보호하는 데 도움을 줍니다."
    },
    unclassified: {
        title: "미분류",
        description: "아직 카테고리로 분류되지 않은 쿠키가 여기에 나열됩니다. 우리는 이러한 개별 쿠키의 제공업체와 협력하여 이를 분류하고 있습니다."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "왼쪽" : "오른쪽";
    window.__intaCmpLocalePayload = {
        slug: "ko",
        cookieSettingsLabel: "쿠키 설정",
        showHideDetails: "세부정보 보기",
        acceptLabel: "동의",
        acceptShortLabel: "동의",
        declineLabel: "거부",
        saveSelectionLabel: "저장",
        settingsLabel: "설정",
        policyLinkLabel: "우리의 개인정보 보호정책 및 쿠키 정책",
        bannerMessage: "모든 쿠키를 수락함으로써 " + document.domain + "이(가) 더 나은 솔루션을 개발할 수 있도록 지원합니다.</p><p>필수 쿠키만 허용할지 아니면 모든 쿠키를 허용할지 선택하세요.",
        consentModeNotice: "당사는 Google 동의 모드(고급)를 사용합니다. 귀하가 동의하기 전에도, 그리고 거부하더라도 이 웹사이트의 Google 태그는 쿠키 없이 Google에 핑(예: 페이지가 조회되었다는 사실)을 계속 전송하며, 귀하의 기기에 쿠키를 설정하거나 읽지 않습니다.",
        tcf: {
            "tcfNoticeIntro": "귀하의 동의하에 {partners}는 쿠키와 같은 정보를 기기에 저장 및/또는 액세스하고, 고유 식별자 및 기기가 전송하는 표준 정보와 같은 개인 데이터를 다음 목적으로 처리합니다:",
            "tcfNoticePartners": "당사 및 당사 파트너",
            "tcfNoticePartnersCount": "당사 및 {count}개 파트너",
            "tcfNoticeChoices": "일부 파트너는 동의 대신 정당한 이익에 근거합니다. 이에 반대하고 목적별·파트너별로 선택하려면 '{details}' › '{ads}'에서 할 수 있습니다. 개인정보 설정 아이콘을 통해 언제든지 선택을 변경하거나 철회할 수 있으며, 선택은 이 웹사이트에만 적용됩니다.",
            "tcfNoticeVendorList": "파트너 보기",
            "tcfNoticeVendorListCount": "{count}개 파트너 보기",
            "tcfTabAds": "광고 설정",
            "tcfTabCookies": "쿠키"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">당신이 통제합니다</h3>"
            + "<p>우리는 우리의 비즈니스 파트너와 함께 쿠키와 같은 기술을 사용하여 다양한 목적을 위해 귀하에 대한 정보를 수집합니다. 여기에는 다음이 포함됩니다:</p>"
            + "<ol>"
            + "<li>기능성</li>"
            + "<li>분석</li>"
            + "<li>광고</li>"
            + "</ol>"
            + "<p>'수락'을 클릭함으로써, 당신은 이 모든 목적에 동의합니다. 또한, 목적 옆의 체크박스를 선택하고 '설정 저장'을 클릭함으로써 동의할 특정 목적을 선택할 수 있습니다.</p>"
            + "<p>웹사이트 하단 " + arrangeWord + " 모서리에 있는 작은 아이콘을 클릭하여 언제든지 동의를 철회할 수 있습니다.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International 개인정보 보호정책</button>',
        categories: categories
    };
})();
