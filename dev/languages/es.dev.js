(function () {
    var categories = {
    saveSettings: "Rechazar",
    necessary: {
        title: "Necesario",
        description: "Las tecnologías web y las cookies necesarias hacen que nuestro sitio web sea técnicamente accesible y utilizable para usted. Esto se aplica a funcionalidades básicas fundamentales como la navegación en el sitio web, la visualización correcta en su navegador de Internet o la solicitud de su consentimiento. Sin estas tecnologías web y cookies, nuestro sitio web no funciona."
    },
    functional: {
        title: "Funcional",
        description: "Las cookies funcionales permiten guardar información que cambia la forma en que aparece o actúa el sitio web. Por ejemplo, su idioma o región preferidos."
    },
    statisic: {
        title: "Analítica",
        description: "Queremos mejorar letantemente la facilidad de uso y el rendimiento de nuestros sitios web. Por esta razón, utilizamos tecnologías de análisis (incluidas las cookies) que miden y evalúan de forma seudónima qué funciones y contenidos de nuestros sitios web se utilizan, cómo y con qué frecuencia. Sobre esta base, podemos mejorar nuestros sitios web para los usuarios."
    },
    marketing: {
        title: "Marketing",
        description: "Utilizamos tecnologías web (también cookies) de socios seleccionados para poder mostrarle contenido y publicidad especialmente adaptados a usted en sitios web y redes sociales. Este contenido se selecciona y muestra en función de su comportamiento de uso. Las cookies publicitarias o de marketing se utilizan para proporcionar a los visitantes anuncios y campañas de marketing relevantes. Estas cookies rastrean a los visitantes a través de sitios web y recopilan información para proporcionar anuncios personalizados."
    },
    security: {
        title: "Seguridad",
        description: "Las cookies de seguridad ayudan a identificar y prevenir riesgos de seguridad, detectar actividades fraudulentas y proteger nuestro sitio web y a sus usuarios."
    },
    unclassified: {
        title: "Sin clasificar",
        description: "Las cookies que aún no han sido clasificadas en una categoría se enumeran aquí. Estamos trabajando con los proveedores de estas cookies individuales para clasificarlas."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "izquierda" : "derecha";
    window.__intaCmpLocalePayload = {
        slug: "es",
        cookieSettingsLabel: "Configuración de cookies",
        showHideDetails: "Mostrar detalles",
        acceptLabel: "Aceptar",
        acceptShortLabel: "Aceptar",
        declineLabel: "Rechazar",
        saveSelectionLabel: "Guardar",
        settingsLabel: "Configuración",
        policyLinkLabel: "Nuestra política de privacidad y cookies",
        bannerMessage: "Al aceptar todas las cookies, apoyas a " + document.domain + " en el desarrollo de una mejor solución para ti.</p><p>Seleccione si desea permitir solo las cookies necesarias o si desea permitir todas las cookies.",
        consentModeNotice: "Utilizamos el modo de consentimiento de Google (avanzado). Antes de que des tu consentimiento, e incluso si lo rechazas, las etiquetas de Google de este sitio web siguen enviando pings sin cookies a Google (por ejemplo, que se ha visto una página), sin instalar ni leer cookies en tu dispositivo.",
        tcf: {
            "tcfNoticeIntro": "Con tu consentimiento, {partners} almacenamos y/o accedemos a información en un dispositivo, como cookies, y tratamos datos personales, como identificadores únicos e información estándar enviada por un dispositivo, para:",
            "tcfNoticePartners": "nosotros y nuestros socios",
            "tcfNoticePartnersCount": "nosotros y nuestros {count} socios",
            "tcfNoticeChoices": "Algunos socios se basan en el interés legítimo en lugar del consentimiento: puedes oponerte a ello y elegir por finalidad y por socio en «{details}» › «{ads}». Puedes cambiar o retirar tus opciones en cualquier momento mediante el icono de configuración de privacidad; solo se aplican a este sitio web.",
            "tcfNoticeVendorList": "Ver nuestros socios",
            "tcfNoticeVendorListCount": "Ver nuestros {count} socios",
            "tcfTabAds": "Configuración de anuncios",
            "tcfTabCookies": "Cookies"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Tienes el control</h3>"
            + "<p>Nosotros y nuestros socios comerciales utilizamos tecnologías, incluidas las cookies, para recopilar información sobre usted con diversos fines, incluidos:</p>"
            + "<ol>"
            + "<li>Funcional</li>"
            + "<li>Analítica</li>"
            + "<li>Publicidad</li>"
            + "</ol>"
            + "<p>Al hacer clic en \"Aceptar\", usted da su consentimiento para todos estos fines. También puede decidir a qué fines dar su consentimiento marcando la casilla junto al fin y haciendo clic en \"Guardar configuración\".</p>"
            + "<p>Puede retirar su consentimiento en cualquier momento haciendo clic en el pequeño icono en la esquina inferior " + arrangeWord + " del sitio web.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International política de privacidad</button>',
        categories: categories
    };
})();
