(function () {
    var categories = {
    saveSettings: "Odrzuć",
    necessary: {
        title: "Niezbędne",
        description: "Niezbędne technologie internetowe i pliki cookie sprawiają, że nasza strona internetowa jest technicznie dostępna i użyteczna dla Ciebie. Dotyczy to podstawowych funkcji, takich jak nawigacja po stronie, prawidłowe wyświetlanie w przeglądarce internetowej lub żądanie Twojej zgody. Bez tych technologii internetowych i plików cookie nasza strona nie działa."
    },
    functional: {
        title: "Funkcjonalne",
        description: "Pliki cookie funkcjonalne umożliwiają przechowywanie informacji, które zmieniają wygląd lub działanie strony. Na przykład preferowany język lub region."
    },
    statisic: {
        title: "Analityka",
        description: "Stale dążymy do poprawy użyteczności i wydajności naszych stron internetowych. Dlatego korzystamy z technologii analitycznych (w tym plików cookie), które pseudonimizują pomiar i ocenę, które funkcje i treści naszych stron są używane, jak i jak często. Na tej podstawie możemy poprawić nasze strony dla użytkowników."
    },
    marketing: {
        title: "Reklama",
        description: "Korzystamy z technologii internetowych (w tym plików cookie) od wybranych partnerów, aby móc wyświetlać Ci treści i reklamy specjalnie dostosowane do Ciebie na stronach internetowych i w mediach społecznościowych. Treści te są wybierane i wyświetlane na podstawie Twojego zachowania podczas korzystania z sieci. Pliki cookie reklamowe lub marketingowe są używane do dostarczania odwiedzającym odpowiednich reklam i kampanii marketingowych. Te pliki cookie śledzą odwiedzających na różnych stronach internetowych i zbierają informacje w celu dostarczenia spersonalizowanych reklam."
    },
    security: {
        title: "Bezpieczeństwo",
        description: "Pliki cookie związane z bezpieczeństwem pomagają identyfikować i zapobiegać zagrożeniom bezpieczeństwa, wykrywać oszukańcze działania oraz chronić naszą stronę internetową i jej użytkowników."
    },
    unclassified: {
        title: "Niesklasyfikowane",
        description: "Pliki cookie, które nie zostały jeszcze przypisane do żadnej kategorii, są wymienione tutaj. Współpracujemy z dostawcami tych poszczególnych plików cookie, aby je sklasyfikować."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "lewy" : "prawy";
    window.__intaCmpLocalePayload = {
        slug: "pl",
        cookieSettingsLabel: "Ustawienia plików cookie",
        showHideDetails: "Pokaż szczegóły",
        acceptLabel: "Zaakceptuj",
        acceptShortLabel: "Zaakceptuj",
        declineLabel: "Odrzuć",
        saveSelectionLabel: "Zapisz",
        settingsLabel: "Ustawienia",
        policyLinkLabel: "Nasza polityka prywatności i plików cookie",
        bannerMessage: "Akceptując wszystkie pliki cookie, wspierasz " + document.domain + " w opracowywaniu lepszego rozwiązania dla Ciebie.</p><p>Wybierz, czy chcesz zezwolić tylko na niezbędne pliki cookie, czy zezwolić na wszystkie pliki cookie.",
        consentModeNotice: "Korzystamy z trybu uzyskiwania zgody Google (zaawansowanego). Zanim wyrazisz zgodę, a także jeśli ją odrzucisz, tagi Google na tej stronie nadal wysyłają do Google pingi bez plików cookie (np. o wyświetleniu strony), nie zapisując ani nie odczytując plików cookie na Twoim urządzeniu.",
        tcf: {
            "tcfNoticeIntro": "Za Twoją zgodą {partners} przechowujemy informacje na urządzeniu i/lub uzyskujemy do nich dostęp, np. pliki cookie, oraz przetwarzamy dane osobowe, np. unikalne identyfikatory i standardowe informacje wysyłane przez urządzenie, w następujących celach:",
            "tcfNoticePartners": "my i nasi partnerzy",
            "tcfNoticePartnersCount": "my i nasi partnerzy ({count})",
            "tcfNoticeChoices": "Niektórzy partnerzy opierają się na prawnie uzasadnionym interesie zamiast na zgodzie — możesz się temu sprzeciwić i dokonać wyboru dla każdego celu i każdego partnera w sekcji „{details}” › „{ads}”. Możesz w każdej chwili zmienić lub wycofać swoje wybory za pomocą ikony ustawień prywatności; dotyczą one tylko tej witryny.",
            "tcfNoticeVendorList": "Zobacz naszych partnerów",
            "tcfNoticeVendorListCount": "Zobacz naszych partnerów ({count})",
            "tcfTabAds": "Ustawienia reklam",
            "tcfTabCookies": "Pliki cookie"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Ty decydujesz o swoich danych</h3>"
            + "<p>My i nasi partnerzy biznesowi wykorzystujemy technologie, w tym pliki cookie, do zbierania informacji o Tobie w różnych celach, w tym:</p>"
            + "<ol>"
            + "<li>Funkcjonalność</li>"
            + "<li>Analityka</li>"
            + "<li>Reklama</li>"
            + "</ol>"
            + "<p>Klikając „Akceptuj”, wyrażasz zgodę na wszystkie te cele. Możesz także zdecydować, które cele chcesz zatwierdzić, zaznaczając pole wyboru obok celu i klikając „Zapisz ustawienia”.</p>"
            + "<p>Możesz wycofać swoją zgodę w dowolnym momencie, klikając małą ikonę w dolnym " + arrangeWord + " rogu strony internetowej.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Jou POPIA-privaatheidsregte</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International polityka prywatności</button>',
        categories: categories
    };
})();
