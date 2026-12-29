/**
 * Lazy-loaded copy for blocked embed placeholders (uc.js: loadUcBlockedIframeMessages()).
 * One entry per banner language (all 47 of dev/languages): the sentence naming the provider
 * ({domain}) and the accept button per cookie category, written as whole phrases because
 * word order differs between languages ("Werbe-Cookies akzeptieren", "마케팅 쿠키 허용").
 * Machine-assisted translations: have native speakers review them.
 */
(function () {
    var COPY = {
        afrikaans: { text: "Hierdie inhoud word verskaf deur {domain}.", marketing: "Aanvaar bemarkingskoekies", functional: "Aanvaar funksionele koekies", statics: "Aanvaar analitiese koekies" },
        arabic: { text: "هذا المحتوى مقدم من {domain}.", marketing: "قبول ملفات تعريف الارتباط التسويقية", functional: "قبول ملفات تعريف الارتباط الوظيفية", statics: "قبول ملفات تعريف الارتباط التحليلية" },
        bulgarian: { text: "Това съдържание се предоставя от {domain}.", marketing: "Приемане на маркетингови бисквитки", functional: "Приемане на функционални бисквитки", statics: "Приемане на аналитични бисквитки" },
        bengali: { text: "এই কনটেন্টটি {domain} সরবরাহ করে।", marketing: "মার্কেটিং কুকি গ্রহণ করুন", functional: "ফাংশনাল কুকি গ্রহণ করুন", statics: "অ্যানালিটিক্স কুকি গ্রহণ করুন" },
        czech: { text: "Tento obsah poskytuje {domain}.", marketing: "Přijmout marketingové cookies", functional: "Přijmout funkční cookies", statics: "Přijmout analytické cookies" },
        danish: { text: "Dette indhold leveres af {domain}.", marketing: "Accepter marketingcookies", functional: "Accepter funktionelle cookies", statics: "Accepter analysecookies" },
        german: { text: "Dieser Inhalt wird von {domain} bereitgestellt.", marketing: "Werbe-Cookies akzeptieren", functional: "Funktionale Cookies akzeptieren", statics: "Analyse-Cookies akzeptieren" },
        greek: { text: "Αυτό το περιεχόμενο παρέχεται από {domain}.", marketing: "Αποδοχή cookies μάρκετινγκ", functional: "Αποδοχή λειτουργικών cookies", statics: "Αποδοχή cookies ανάλυσης" },
        english: { text: "This content is provided by {domain}.", marketing: "Accept marketing cookies", functional: "Accept functional cookies", statics: "Accept analytics cookies" },
        spanish: { text: "Este contenido es proporcionado por {domain}.", marketing: "Aceptar cookies de marketing", functional: "Aceptar cookies funcionales", statics: "Aceptar cookies analíticas" },
        estonian: { text: "Selle sisu pakub {domain}.", marketing: "Nõustu turundusküpsistega", functional: "Nõustu funktsionaalsete küpsistega", statics: "Nõustu analüütikaküpsistega" },
        persian: { text: "این محتوا توسط {domain} ارائه می‌شود.", marketing: "پذیرش کوکی‌های بازاریابی", functional: "پذیرش کوکی‌های کاربردی", statics: "پذیرش کوکی‌های تحلیلی" },
        finish: { text: "Tämän sisällön tarjoaa {domain}.", marketing: "Hyväksy markkinointievästeet", functional: "Hyväksy toiminnalliset evästeet", statics: "Hyväksy analytiikkaevästeet" },
        french: { text: "Ce contenu est fourni par {domain}.", marketing: "Accepter les cookies marketing", functional: "Accepter les cookies fonctionnels", statics: "Accepter les cookies analytiques" },
        irish: { text: "Is é {domain} a sholáthraíonn an t-ábhar seo.", marketing: "Glac le fianáin mhargaíochta", functional: "Glac le fianáin fheidhmiúla", statics: "Glac le fianáin anailíse" },
        hebrew: { text: "תוכן זה מסופק על ידי {domain}.", marketing: "אישור עוגיות שיווק", functional: "אישור עוגיות פונקציונליות", statics: "אישור עוגיות אנליטיקה" },
        hindi: { text: "यह सामग्री {domain} द्वारा प्रदान की गई है।", marketing: "मार्केटिंग कुकीज़ स्वीकार करें", functional: "कार्यात्मक कुकीज़ स्वीकार करें", statics: "एनालिटिक्स कुकीज़ स्वीकार करें" },
        croatian: { text: "Ovaj sadržaj pruža {domain}.", marketing: "Prihvati marketinške kolačiće", functional: "Prihvati funkcionalne kolačiće", statics: "Prihvati analitičke kolačiće" },
        hungarian: { text: "Ezt a tartalmat a(z) {domain} biztosítja.", marketing: "Marketing sütik elfogadása", functional: "Funkcionális sütik elfogadása", statics: "Analitikai sütik elfogadása" },
        indonesian: { text: "Konten ini disediakan oleh {domain}.", marketing: "Terima cookie pemasaran", functional: "Terima cookie fungsional", statics: "Terima cookie analitik" },
        icelandic: { text: "Þetta efni er frá {domain}.", marketing: "Samþykkja markaðsvafrakökur", functional: "Samþykkja virknivafrakökur", statics: "Samþykkja greiningarvafrakökur" },
        italian: { text: "Questo contenuto è fornito da {domain}.", marketing: "Accetta i cookie di marketing", functional: "Accetta i cookie funzionali", statics: "Accetta i cookie analitici" },
        japanese: { text: "このコンテンツは {domain} によって提供されています。", marketing: "マーケティング Cookie を許可", functional: "機能性 Cookie を許可", statics: "分析 Cookie を許可" },
        korean: { text: "이 콘텐츠는 {domain}에서 제공됩니다.", marketing: "마케팅 쿠키 허용", functional: "기능 쿠키 허용", statics: "분석 쿠키 허용" },
        lithuanian: { text: "Šį turinį teikia {domain}.", marketing: "Priimti rinkodaros slapukus", functional: "Priimti funkcinius slapukus", statics: "Priimti analitinius slapukus" },
        latvian: { text: "Šo saturu nodrošina {domain}.", marketing: "Pieņemt mārketinga sīkdatnes", functional: "Pieņemt funkcionālās sīkdatnes", statics: "Pieņemt analītikas sīkdatnes" },
        malay: { text: "Kandungan ini disediakan oleh {domain}.", marketing: "Terima kuki pemasaran", functional: "Terima kuki kefungsian", statics: "Terima kuki analitik" },
        maltese: { text: "Dan il-kontenut huwa pprovdut minn {domain}.", marketing: "Aċċetta l-cookies tal-marketing", functional: "Aċċetta l-cookies funzjonali", statics: "Aċċetta l-cookies analitiċi" },
        dutch: { text: "Deze inhoud wordt geleverd door {domain}.", marketing: "Accepteer marketingcookies", functional: "Accepteer functionele cookies", statics: "Accepteer analytische cookies" },
        norwegian: { text: "Dette innholdet leveres av {domain}.", marketing: "Godta markedsføringskapsler", functional: "Godta funksjonelle informasjonskapsler", statics: "Godta analysekapsler" },
        polish: { text: "Ta zawartość jest dostarczana przez {domain}.", marketing: "Akceptuj marketingowe pliki cookie", functional: "Akceptuj funkcjonalne pliki cookie", statics: "Akceptuj analityczne pliki cookie" },
        portuguese: { text: "Este conteúdo é fornecido por {domain}.", marketing: "Aceitar cookies de marketing", functional: "Aceitar cookies funcionais", statics: "Aceitar cookies analíticos" },
        romanian: { text: "Acest conținut este furnizat de {domain}.", marketing: "Acceptă cookie-urile de marketing", functional: "Acceptă cookie-urile funcționale", statics: "Acceptă cookie-urile de analiză" },
        russian: { text: "Этот контент предоставлен {domain}.", marketing: "Принять маркетинговые cookie", functional: "Принять функциональные cookie", statics: "Принять аналитические cookie" },
        slovak: { text: "Tento obsah poskytuje {domain}.", marketing: "Prijať marketingové cookies", functional: "Prijať funkčné cookies", statics: "Prijať analytické cookies" },
        slovenian: { text: "To vsebino zagotavlja {domain}.", marketing: "Sprejmi trženjske piškotke", functional: "Sprejmi funkcionalne piškotke", statics: "Sprejmi analitične piškotke" },
        serbian: { text: "Овај садржај пружа {domain}.", marketing: "Прихвати маркетиншке колачиће", functional: "Прихвати функционалне колачиће", statics: "Прихвати аналитичке колачиће" },
        swedish: { text: "Detta innehåll tillhandahålls av {domain}.", marketing: "Acceptera marknadsföringscookies", functional: "Acceptera funktionella cookies", statics: "Acceptera analyscookies" },
        swahili: { text: "Maudhui haya yanatolewa na {domain}.", marketing: "Kubali vidakuzi vya masoko", functional: "Kubali vidakuzi vya utendaji", statics: "Kubali vidakuzi vya uchanganuzi" },
        tamil: { text: "இந்த உள்ளடக்கத்தை {domain} வழங்குகிறது.", marketing: "சந்தைப்படுத்தல் குக்கீகளை ஏற்கவும்", functional: "செயல்பாட்டு குக்கீகளை ஏற்கவும்", statics: "பகுப்பாய்வு குக்கீகளை ஏற்கவும்" },
        thai: { text: "เนื้อหานี้จัดทำโดย {domain}", marketing: "ยอมรับคุกกี้การตลาด", functional: "ยอมรับคุกกี้เพื่อการใช้งาน", statics: "ยอมรับคุกกี้เพื่อการวิเคราะห์" },
        filipino: { text: "Ang nilalamang ito ay ibinibigay ng {domain}.", marketing: "Tanggapin ang marketing cookies", functional: "Tanggapin ang functional cookies", statics: "Tanggapin ang analytics cookies" },
        turkish: { text: "Bu içerik {domain} tarafından sağlanmaktadır.", marketing: "Pazarlama çerezlerini kabul et", functional: "İşlevsel çerezleri kabul et", statics: "Analitik çerezleri kabul et" },
        ukrainian: { text: "Цей контент надається {domain}.", marketing: "Прийняти маркетингові cookie", functional: "Прийняти функціональні cookie", statics: "Прийняти аналітичні cookie" },
        urdu: { text: "یہ مواد {domain} کی طرف سے فراہم کیا گیا ہے۔", marketing: "مارکیٹنگ کوکیز قبول کریں", functional: "فنکشنل کوکیز قبول کریں", statics: "تجزیاتی کوکیز قبول کریں" },
        vietnamese: { text: "Nội dung này được cung cấp bởi {domain}.", marketing: "Chấp nhận cookie tiếp thị", functional: "Chấp nhận cookie chức năng", statics: "Chấp nhận cookie phân tích" },
        chinese: { text: "此内容由 {domain} 提供。", marketing: "接受营销 Cookie", functional: "接受功能性 Cookie", statics: "接受分析 Cookie" }
    };

    // Right-to-left languages: the placeholder text is marked dir="rtl".
    var RTL = { arabic: true, hebrew: true, persian: true, urdu: true };

    // Language codes (html lang / INTA.settings.language) and names → COPY key.
    var LANG_TO_KEY = {
        af: "afrikaans", ar: "arabic", bg: "bulgarian", bn: "bengali", cs: "czech", da: "danish",
        de: "german", el: "greek", en: "english", es: "spanish", et: "estonian", fa: "persian",
        fi: "finish", fr: "french", ga: "irish", he: "hebrew", iw: "hebrew", hi: "hindi",
        hr: "croatian", hu: "hungarian", id: "indonesian", "in": "indonesian", is: "icelandic",
        it: "italian", ja: "japanese", ko: "korean", lt: "lithuanian", lv: "latvian", ms: "malay",
        mt: "maltese", nl: "dutch", no: "norwegian", nb: "norwegian", nn: "norwegian",
        pl: "polish", pt: "portuguese", pr: "portuguese", ro: "romanian", ru: "russian",
        sk: "slovak", sl: "slovenian", sr: "serbian", sv: "swedish", sw: "swahili", ta: "tamil",
        th: "thai", tl: "filipino", fil: "filipino", tr: "turkish", uk: "ukrainian", ur: "urdu",
        vi: "vietnamese", zh: "chinese",
        finnish: "finish", farsi: "persian", tagalog: "filipino", norsk: "norwegian"
    };
    Object.keys(COPY).forEach(function (key) { LANG_TO_KEY[key] = key; });

    function resolveKey() {
        var raw = typeof intastellarCookieLanguage !== "undefined" && intastellarCookieLanguage
            ? String(intastellarCookieLanguage).trim().toLowerCase().replace(/_/g, "-")
            : "en";
        return LANG_TO_KEY[raw] || LANG_TO_KEY[raw.split("-")[0]] || "english";
    }

    function entry(localeKey) {
        return COPY[localeKey] || COPY[LANG_TO_KEY[localeKey]] || COPY.english;
    }

    function escapeHtml(value) {
        return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    window.__intaResolveBlockedIframeLocaleKey = resolveKey;

    window.__intaBlockedIframeContentMessage = function intaBlockedIframeContentMessage(domain, localeKey) {
        localeKey = localeKey || resolveKey();
        var e = entry(localeKey);
        return "<p" + (RTL[localeKey] ? " dir=\"rtl\"" : "") + ">" + e.text.replace("{domain}", escapeHtml(domain)) + "</p>";
    };

    window.__intaBlockedIframeButtonText = function intaBlockedIframeButtonText(scriptType, localeKey) {
        var e = entry(localeKey || resolveKey());
        return e[scriptType] || e.marketing;
    };
})();
