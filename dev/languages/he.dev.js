(function () {
    var categories = {
    saveSettings: "דחה הכול",
    necessary: {
        title: "הכרחי",
        description: "טכנולוגיות אינטרנט ועוגיות הכרחיות חיוניות כדי להפוך את האתר שלנו לנגיש ופונקציונלי עבורך. הן מאפשרות פונקציות מרכזיות כגון ניווט, תצוגה נכונה בדפדפן שלך וניהול העדפות ההסכמה שלך. ללא טכנולוגיות ועוגיות אלה, האתר שלנו אינו יכול לפעול כראוי."
    },
    functional: {
        title: "פונקציונלי",
        description: "עוגיות פונקציונליות מאפשרות לנו לשמור מידע המשנה את האופן שבו האתר נראה או מתפקד, כגון השפה או האזור המועדפים עליך."
    },
    statisic: {
        title: "אנליטיקה",
        description: "אנו שואפים לשפר באופן מתמיד את חוויית המשתמש והביצועים של האתר שלנו. לשם כך, אנו משתמשים בטכנולוגיות אנליטיות (כולל עוגיות) שמודדות ומעריכות באופן אנונימי אילו תכונות ותוכן באתר שלנו נמצאים בשימוש, כיצד ובאיזו תדירות. נתונים אלה עוזרים לנו לשפר את האתר עבור המשתמשים."
    },
    marketing: {
        title: "שיווק",
        description: "אנו משתמשים בטכנולוגיות אינטרנט (כולל עוגיות) משותפים מהימנים כדי להציג עבורך תוכן ופרסומות המותאמים אישית באתרים וברשתות חברתיות. תוכן זה נבחר ומוצג בהתבסס על התנהגות הגלישה שלך. עוגיות פרסום ושיווק משמשות להצגת מודעות וקמפיינים רלוונטיים, למעקב אחר מבקרים באתרים שונים ולאיסוף מידע להצגת פרסומות מותאמות אישית."
    },
    security: {
        title: "אבטחה",
        description: "עוגיות אבטחה מסייעות לזהות ולמנוע סיכוני אבטחה, לאתר פעילות הונאה ולהגן על האתר שלנו ועל המשתמשים בו."
    },
    unclassified: {
        title: "לא מסווג",
        description: "עוגיות שטרם סווגו לקטגוריה כלשהי מפורטות כאן. אנו פועלים יחד עם ספקי העוגיות הבודדות הללו על מנת לסווג אותן."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "שמאלית" : "ימנית";
    window.__intaCmpLocalePayload = {
        slug: "he",
        cookieSettingsLabel: "הגדרות עוגיות",
        showHideDetails: "הצג פרטים",
        acceptLabel: "אישור",
        acceptShortLabel: "אישור",
        declineLabel: "דחה הכול",
        saveSelectionLabel: "שמור הגדרות",
        settingsLabel: "הגדרות",
        policyLinkLabel: "מדיניות הפרטיות והעוגיות שלנו",
        bannerMessage: "באישור כל העוגיות, אתה תומך ב-" + document.domain + " בפיתוח פתרון טוב יותר עבורך.</p><p>בחר האם ברצונך לאפשר רק את העוגיות ההכרחיות או לאפשר את כל העוגיות.",
        consentModeNotice: "אנו משתמשים במצב ההסכמה של Google (מתקדם). לפני שתיתן את הסכמתך, וגם אם תסרב, תגי Google באתר זה ממשיכים לשלוח ל-Google פינגים ללא קובצי Cookie (לדוגמה, שדף נצפה), מבלי להגדיר או לקרוא קובצי Cookie במכשיר שלך.",
        tcf: {
            "tcfNoticeIntro": "בהסכמתך, {partners} מאחסנים מידע במכשיר ו/או ניגשים אליו, כגון קובצי Cookie, ומעבדים נתונים אישיים, כגון מזהים ייחודיים ומידע סטנדרטי שנשלח על ידי מכשיר, לצורך:",
            "tcfNoticePartners": "אנחנו והשותפים שלנו",
            "tcfNoticePartnersCount": "אנחנו ו-{count} השותפים שלנו",
            "tcfNoticeChoices": "חלק מהשותפים מסתמכים על אינטרס לגיטימי במקום על הסכמה — באפשרותך להתנגד לכך ולבחור לפי מטרה ולפי שותף תחת „{details}” › „{ads}”. באפשרותך לשנות או לבטל את הבחירות שלך בכל עת דרך סמל הגדרות הפרטיות; הן חלות על אתר זה בלבד.",
            "tcfNoticeVendorList": "הצגת השותפים שלנו",
            "tcfNoticeVendorListCount": "הצגת {count} השותפים שלנו",
            "tcfTabAds": "הגדרות מודעות",
            "tcfTabCookies": "קובצי Cookie"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">השליטה בידיך</h3>"
            + "<p>אנו והשותפים המהימנים שלנו משתמשים בטכנולוגיות, כגון עוגיות, לאיסוף מידע למטרות שונות, ובכללן:</p>"
            + "<ol>"
            + "<li>פונקציונלי</li>"
            + "<li>אנליטיקה</li>"
            + "<li>שיווק</li>"
            + "</ol>"
            + "<p>בלחיצה על 'אישור', אתה מסכים לכל המטרות הללו. לחלופין, תוכל לבחור את המטרות הספציפיות שאתה מסכים להן על ידי סימון התיבות ולחיצה על 'שמור הגדרות'.</p>"
            + "<p>תוכל למשוך את הסכמתך בכל עת על ידי לחיצה על הסמל הקטן בפינה ה" + arrangeWord + " התחתונה של האתר.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights (POPIA)</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Seus direitos de privacidade (LGPD)</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">מדיניות הפרטיות של Intastellar Solutions, International</button>',
        categories: categories
    };
})();
