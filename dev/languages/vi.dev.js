(function () {
    var categories = {
    saveSettings: "Từ chối tất cả",
    necessary: {
        title: "Cần thiết",
        description: "Các công nghệ web và cookie cần thiết giúp trang web của chúng tôi có thể truy cập và hoạt động được đối với bạn. Chúng cho phép các chức năng chính như điều hướng, hiển thị đúng trên trình duyệt của bạn và quản lý các tùy chọn đồng ý của bạn. Nếu không có các công nghệ và cookie này, trang web của chúng tôi không thể hoạt động đúng cách."
    },
    functional: {
        title: "Chức năng",
        description: "Cookie chức năng cho phép chúng tôi lưu trữ thông tin làm thay đổi giao diện hoặc hành vi của trang web, chẳng hạn như ngôn ngữ hoặc khu vực bạn ưa thích."
    },
    statisic: {
        title: "Phân tích",
        description: "Chúng tôi luôn cố gắng cải thiện trải nghiệm người dùng và hiệu suất của trang web. Để làm được điều này, chúng tôi sử dụng các công nghệ phân tích (bao gồm cookie) để đo lường và đánh giá một cách ẩn danh cách thức, thời điểm và những tính năng, nội dung nào trên trang web được sử dụng. Dữ liệu này giúp chúng tôi cải thiện trang web cho người dùng."
    },
    marketing: {
        title: "Tiếp thị",
        description: "Chúng tôi sử dụng các công nghệ web (bao gồm cookie) từ các đối tác đáng tin cậy để cung cấp nội dung và quảng cáo được thiết kế riêng cho bạn trên các trang web và nền tảng mạng xã hội. Nội dung này được lựa chọn và hiển thị dựa trên hành vi duyệt web của bạn. Cookie quảng cáo và tiếp thị được sử dụng để hiển thị quảng cáo và chiến dịch phù hợp, theo dõi khách truy cập trên nhiều trang web và thu thập thông tin để đưa ra quảng cáo được cá nhân hóa."
    },
    security: {
        title: "Bảo mật",
        description: "Cookie bảo mật giúp xác định và ngăn chặn các rủi ro bảo mật, phát hiện hoạt động gian lận và bảo vệ trang web của chúng tôi cùng người dùng."
    },
    unclassified: {
        title: "Chưa phân loại",
        description: "Các cookie chưa được phân loại vào danh mục nào được liệt kê tại đây. Chúng tôi đang làm việc với các nhà cung cấp của từng cookie này để phân loại chúng."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "trái" : "phải";
    window.__intaCmpLocalePayload = {
        slug: "vi",
        cookieSettingsLabel: "Cài đặt Cookie",
        showHideDetails: "Hiện chi tiết",
        acceptLabel: "Chấp nhận",
        acceptShortLabel: "Chấp nhận",
        declineLabel: "Từ chối tất cả",
        saveSelectionLabel: "Lưu cài đặt",
        settingsLabel: "Cài đặt",
        policyLinkLabel: "Chính sách Quyền riêng tư và Cookie của chúng tôi",
        bannerMessage: "Bằng cách chấp nhận tất cả cookie, bạn hỗ trợ " + document.domain + " phát triển một giải pháp tốt hơn cho bạn.</p><p>Hãy chọn xem bạn muốn chỉ cho phép các cookie cần thiết hay cho phép tất cả cookie.",
        consentModeNotice: "Chúng tôi sử dụng Chế độ đồng ý của Google (nâng cao). Trước khi bạn đồng ý, và ngay cả khi bạn từ chối, các thẻ Google trên trang web này vẫn gửi các ping không dùng cookie đến Google (ví dụ: một trang đã được xem), mà không đặt hoặc đọc cookie trên thiết bị của bạn.",
        tcf: {
            "tcfNoticeIntro": "Khi có sự đồng ý của bạn, {partners} lưu trữ và/hoặc truy cập thông tin trên thiết bị, chẳng hạn như cookie, và xử lý dữ liệu cá nhân, chẳng hạn như mã nhận dạng duy nhất và thông tin tiêu chuẩn do thiết bị gửi, cho các mục đích:",
            "tcfNoticePartners": "chúng tôi và các đối tác của chúng tôi",
            "tcfNoticePartnersCount": "chúng tôi và {count} đối tác của chúng tôi",
            "tcfNoticeChoices": "Một số đối tác dựa trên lợi ích hợp pháp thay vì sự đồng ý — bạn có thể phản đối điều đó và lựa chọn theo từng mục đích, từng đối tác trong “{details}” › “{ads}”. Bạn có thể thay đổi hoặc rút lại lựa chọn bất cứ lúc nào qua biểu tượng cài đặt quyền riêng tư; lựa chọn chỉ áp dụng cho trang web này.",
            "tcfNoticeVendorList": "Xem các đối tác của chúng tôi",
            "tcfNoticeVendorListCount": "Xem {count} đối tác của chúng tôi",
            "tcfTabAds": "Cài đặt quảng cáo",
            "tcfTabCookies": "Cookie"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Bạn có toàn quyền kiểm soát</h3>"
            + "<p>Chúng tôi và các đối tác đáng tin cậy sử dụng các công nghệ, chẳng hạn như cookie, để thu thập thông tin cho nhiều mục đích khác nhau, bao gồm:</p>"
            + "<ol>"
            + "<li>Chức năng</li>"
            + "<li>Phân tích</li>"
            + "<li>Tiếp thị</li>"
            + "</ol>"
            + "<p>Bằng cách nhấp vào 'Chấp nhận', bạn đồng ý với tất cả các mục đích này. Ngoài ra, bạn có thể chọn các mục đích cụ thể mà bạn đồng ý bằng cách đánh dấu vào các hộp kiểm và nhấp vào 'Lưu cài đặt'.</p>"
            + "<p>Bạn có thể rút lại sự đồng ý của mình bất cứ lúc nào bằng cách nhấp vào biểu tượng nhỏ ở góc dưới bên " + arrangeWord + " của trang web.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Chính sách quyền riêng tư của Intastellar Solutions, International</button>',
        categories: categories
    };
})();
