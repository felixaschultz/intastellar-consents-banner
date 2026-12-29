(function () {
    var categories = {
    saveSettings: "Tolak Semua",
    necessary: {
        title: "Perlu",
        description: "Teknologi web dan kuki yang perlu adalah penting untuk menjadikan laman web kami boleh diakses dan berfungsi untuk anda. Ia membolehkan ciri utama seperti navigasi, paparan yang betul dalam pelayar anda, dan pengurusan pilihan persetujuan anda. Tanpa teknologi dan kuki ini, laman web kami tidak dapat berfungsi dengan baik."
    },
    functional: {
        title: "Fungsian",
        description: "Kuki fungsian membolehkan kami menyimpan maklumat yang mengubah rupa atau tingkah laku laman web, seperti bahasa atau wilayah pilihan anda."
    },
    statisic: {
        title: "Analitik",
        description: "Kami sentiasa berusaha untuk meningkatkan pengalaman pengguna dan prestasi laman web kami. Untuk mencapai ini, kami menggunakan teknologi analitik (termasuk kuki) yang secara tanpa nama mengukur dan menilai ciri dan kandungan laman web kami yang digunakan, bagaimana, dan berapa kerap. Data ini membantu kami meningkatkan laman web kami untuk pengguna."
    },
    marketing: {
        title: "Pemasaran",
        description: "Kami menggunakan teknologi web (termasuk kuki) daripada rakan kongsi yang dipercayai untuk menyampaikan kandungan dan iklan yang disesuaikan khas untuk anda di laman web dan platform media sosial. Kandungan ini dipilih dan dipaparkan berdasarkan tingkah laku pelayaran anda. Kuki iklan dan pemasaran digunakan untuk memaparkan iklan dan kempen yang relevan, menjejaki pelawat merentas laman, dan mengumpul maklumat untuk menyampaikan iklan yang diperibadikan."
    },
    security: {
        title: "Keselamatan",
        description: "Kuki keselamatan membantu mengenal pasti dan mencegah risiko keselamatan, mengesan aktiviti penipuan, dan melindungi laman web kami serta penggunanya."
    },
    unclassified: {
        title: "Tidak Dikelaskan",
        description: "Kuki yang belum dikelaskan ke dalam mana-mana kategori disenaraikan di sini. Kami sedang bekerjasama dengan penyedia setiap kuki ini untuk mengklasifikasikannya."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "kiri" : "kanan";
    window.__intaCmpLocalePayload = {
        slug: "ms",
        cookieSettingsLabel: "Tetapan Kuki",
        showHideDetails: "Tunjukkan butiran",
        acceptLabel: "Terima",
        acceptShortLabel: "Terima",
        declineLabel: "Tolak Semua",
        saveSelectionLabel: "Simpan tetapan",
        settingsLabel: "Tetapan",
        policyLinkLabel: "Dasar Privasi dan Kuki Kami",
        bannerMessage: "Dengan menerima semua kuki, anda menyokong " + document.domain + " dalam membangunkan penyelesaian yang lebih baik untuk anda.</p><p>Pilih sama ada anda hanya mahu membenarkan kuki yang perlu atau membenarkan semua kuki.",
        consentModeNotice: "Kami menggunakan Mod Persetujuan Google (lanjutan). Sebelum anda memberikan persetujuan, dan walaupun anda menolak, tag Google di laman web ini masih menghantar ping tanpa kuki kepada Google (contohnya, bahawa sesuatu halaman telah dilihat), tanpa menetapkan atau membaca kuki pada peranti anda.",
        tcf: {
            "tcfNoticeIntro": "Dengan persetujuan anda, {partners} menyimpan dan/atau mengakses maklumat pada peranti, seperti kuki, dan memproses data peribadi, seperti pengecam unik dan maklumat standard yang dihantar oleh peranti, untuk:",
            "tcfNoticePartners": "kami dan rakan kongsi kami",
            "tcfNoticePartnersCount": "kami dan {count} rakan kongsi kami",
            "tcfNoticeChoices": "Sesetengah rakan kongsi bergantung pada kepentingan sah dan bukannya persetujuan — anda boleh membantahnya dan memilih mengikut tujuan dan mengikut rakan kongsi di bawah “{details}” › “{ads}”. Anda boleh menukar atau menarik balik pilihan anda pada bila-bila masa melalui ikon tetapan privasi; pilihan itu hanya terpakai untuk laman web ini.",
            "tcfNoticeVendorList": "Lihat rakan kongsi kami",
            "tcfNoticeVendorListCount": "Lihat {count} rakan kongsi kami",
            "tcfTabAds": "Tetapan iklan",
            "tcfTabCookies": "Kuki"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Anda mempunyai kawalan</h3>"
            + "<p>Kami dan rakan kongsi kami yang dipercayai menggunakan teknologi, seperti kuki, untuk mengumpul maklumat bagi pelbagai tujuan, termasuk:</p>"
            + "<ol>"
            + "<li>Fungsian</li>"
            + "<li>Analitik</li>"
            + "<li>Pemasaran</li>"
            + "</ol>"
            + "<p>Dengan mengklik 'Terima', anda bersetuju dengan semua tujuan ini. Sebagai alternatif, anda boleh memilih tujuan tertentu yang anda setujui dengan menandakan kotak semak dan mengklik 'Simpan Tetapan'.</p>"
            + "<p>Anda boleh menarik balik persetujuan anda pada bila-bila masa dengan mengklik ikon kecil di penjuru bawah " + arrangeWord + " laman web.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Dasar privasi Intastellar Solutions, International</button>',
        categories: categories
    };
})();
