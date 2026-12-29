(function () {
    var categories = {
    saveSettings: "拒绝",
    necessary: {
        title: "必要的",
        description: "必要的网络技术和Cookie使我们的网站在技术上对您可访问和可用。这适用于基本的基本功能，例如网站导航、在您的互联网浏览器中的正确显示或请求您的同意。没有这些网络技术和Cookie，我们的网站无法正常工作。"
    },
    functional: {
        title: "功能性",
        description: "功能性Cookie允许我们存储更改网站外观或行为的信息。例如，您首选的语言或地区。"
    },
    statisic: {
        title: "分析",
        description: "我们希望不断改善我们网站的可用性和性能。因此，我们使用分析技术（包括Cookie），这些技术以假名方式测量和评估我们网站的哪些功能和内容被使用、如何使用以及使用频率。基于此，我们可以改善我们的网站以满足用户需求。"
    },
    marketing: {
        title: "营销",
        description: "我们使用来自精选合作伙伴的网络技术（包括Cookie），以便在网站和社交媒体上向您展示特别为您量身定制的内容和广告。这些内容根据您的使用行为进行选择和显示。广告或营销Cookie用于向访问者提供相关的广告和营销活动。这些Cookie在不同的网站上跟踪访问者，并收集信息以提供个性化的广告。"
    },
    security: {
        title: "安全",
        description: "安全性Cookie有助于识别和预防安全风险、检测欺诈活动，并保护我们的网站及其用户。"
    },
    unclassified: {
        title: "未分类",
        description: "尚未归类的Cookie会列示于此。我们正在与这些Cookie的各个提供商合作，对其进行分类。"
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "左侧" : "右侧";
    window.__intaCmpLocalePayload = {
        slug: "zh",
        cookieSettingsLabel: "Cookie 设置",
        showHideDetails: "显示详情",
        acceptLabel: "接受",
        acceptShortLabel: "接受",
        declineLabel: "拒绝",
        saveSelectionLabel: "保存设置",
        settingsLabel: "设置",
        policyLinkLabel: "我们的隐私和 Cookie 政策",
        bannerMessage: "通过接受所有cookie，您支持" + document.domain + "为您开发更好的解决方案。</p><p>选择是否只允许必要的cookie或允许所有cookie。",
        consentModeNotice: "我们使用 Google 同意模式（高级）。在您同意之前，即使您拒绝，本网站上的 Google 代码仍会向 Google 发送无 Cookie 的 ping（例如某个页面已被浏览），但不会在您的设备上设置或读取 Cookie。",
        tcf: {
            "tcfNoticeIntro": "在征得您同意后，{partners}会在设备上存储和/或访问信息（例如 Cookie），并处理个人数据（例如唯一标识符和设备发送的标准信息），用于：",
            "tcfNoticePartners": "我们和我们的合作伙伴",
            "tcfNoticePartnersCount": "我们和我们的 {count} 个合作伙伴",
            "tcfNoticeChoices": "部分合作伙伴依据正当利益而非同意处理数据——您可以对此提出反对，并在「{details}」›「{ads}」中按目的和按合作伙伴进行选择。您可以随时通过隐私设置图标更改或撤回您的选择；这些选择仅适用于本网站。",
            "tcfNoticeVendorList": "查看我们的合作伙伴",
            "tcfNoticeVendorListCount": "查看我们的 {count} 个合作伙伴",
            "tcfTabAds": "广告设置",
            "tcfTabCookies": "Cookie"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">你掌控一切</h3>"
            + "<p>我们和我们的商业伙伴使用技术，包括 cookies，收集关于您的信息用于各种目的，包括：</p>"
            + "<ol>"
            + "<li>功能性</li>"
            + "<li>分析</li>"
            + "<li>广告</li>"
            + "</ol>"
            + "<p>点击“接受”即表示您同意所有这些目的。您也可以选择您同意的具体目的，通过勾选目的旁边的复选框并点击“保存设置”。</p>"
            + "<p>您可以随时通过点击网站底部 " + arrangeWord + " 角落的小图标来撤销您的同意。</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International 隐私政策</button>',
        categories: categories
    };
})();
