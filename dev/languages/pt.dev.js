(function () {
    var categories = {
    saveSettings: "Recusar",
    necessary: {
        title: "Necessário",
        description: "As tecnologias web e os cookies necessários tornam o nosso site tecnicamente acessível e utilizável para si. Isto aplica-se a funcionalidades básicas fundamentais como a navegação no site, a visualização correta no seu navegador de Internet ou o pedido do seu consentimento. Sem estas tecnologias web e cookies, o nosso site não funciona."
    },
    functional: {
        title: "Funcional",
        description: "Os cookies funcionais permitem guardar informações que alteram a forma como o site aparece ou se comporta. Por exemplo, o seu idioma ou região preferidos."
    },
    statisic: {
        title: "Análise",
        description: "Queremos melhorar letantemente a usabilidade e o desempenho dos nossos sites. Para isso, utilizamos tecnologias de análise (incluindo cookies) que medem e avaliam de forma pseudónima quais as funções e conteúdos dos nossos sites que são utilizados, como e com que frequência. Com base nisso, podemos melhorar os nossos sites para os utilizadores."
    },
    marketing: {
        title: "Marketing",
        description: "Utilizamos tecnologias web (também cookies) de parceiros selecionados para lhe mostrar conteúdo e publicidade especialmente adaptados a si em sites web e redes sociais. Este conteúdo é selecionado e exibido com base no seu comportamento de utilização. Os cookies publicitários ou de marketing são utilizados para fornecer aos visitantes anúncios e campanhas de marketing relevantes. Estes cookies rastreiam visitantes em sites web e recolhem informações para fornecer anúncios personalizados."
    },
    security: {
        title: "Segurança",
        description: "Os cookies de segurança ajudam a identificar e prevenir riscos de segurança, detetar atividades fraudulentas e proteger o nosso site e os seus utilizadores."
    },
    unclassified: {
        title: "Não classificados",
        description: "Os cookies que ainda não foram classificados numa categoria estão listados aqui. Estamos a trabalhar com os fornecedores destes cookies individuais para os classificar."
    }
};
    var arrangeWord = (window.INTA && window.INTA.settings && window.INTA.settings.arrange == "ltr") ? "esquerda" : "direita";
    window.__intaCmpLocalePayload = {
        slug: "pt",
        cookieSettingsLabel: "Configurações de cookies",
        showHideDetails: "Ver detalhes",
        acceptLabel: "Aceitar",
        acceptShortLabel: "Aceitar",
        declineLabel: "Recusar",
        saveSelectionLabel: "Salvar",
        settingsLabel: "Configurações",
        policyLinkLabel: "Nossa política de privacidade e cookies",
        bannerMessage: "Ao aceitar todos os cookies, você apoia " + document.domain + " no desenvolvimento de uma solução melhor para você.</p><p>Escolha se deseja permitir apenas os cookies necessários ou se deseja permitir todos os cookies.",
        consentModeNotice: "Utilizamos o modo de consentimento do Google (avançado). Antes de dar o seu consentimento, e mesmo que recuse, as tags do Google neste site continuam a enviar pings sem cookies para o Google (por exemplo, que uma página foi visualizada), sem definir ou ler cookies no seu dispositivo.",
        tcf: {
            "tcfNoticeIntro": "Com o seu consentimento, {partners} armazenamos e/ou acedemos a informações num dispositivo, como cookies, e tratamos dados pessoais, como identificadores únicos e informações padrão enviadas por um dispositivo, para:",
            "tcfNoticePartners": "nós e os nossos parceiros",
            "tcfNoticePartnersCount": "nós e os nossos {count} parceiros",
            "tcfNoticeChoices": "Alguns parceiros baseiam-se no interesse legítimo em vez do consentimento — pode opor-se a isso e escolher por finalidade e por parceiro em «{details}» › «{ads}». Pode alterar ou retirar as suas escolhas a qualquer momento através do ícone das definições de privacidade; aplicam-se apenas a este website.",
            "tcfNoticeVendorList": "Ver os nossos parceiros",
            "tcfNoticeVendorListCount": "Ver os nossos {count} parceiros",
            "tcfTabAds": "Definições de anúncios",
            "tcfTabCookies": "Cookies"
        },
        settingsMessage: "<h3 style=\"    font-size: 25px;\">Você está no controle</h3>"
            + "<p>Nós e nossos parceiros comerciais usamos tecnologias, incluindo cookies, para coletar informações sobre você para diversos fins, incluindo:</p>"
            + "<ol>"
            + "<li>Funcional</li>"
            + "<li>Análise</li>"
            + "<li>Publicidade</li>"
            + "</ol>"
            + "<p>Ao clicar em \"Aceitar\", você dá seu consentimento para todos esses fins. Você também pode optar por especificar os fins aos quais consente marcando a caixa ao lado do fim e clicando em \"Salvar configurações\".</p>"
            + "<p>Você pode retirar seu consentimento a qualquer momento clicando no pequeno ícone na parte inferior " + arrangeWord + " do site.</p>",
        settingsMessageSuffix: '<button data-inta-rights="popia"' + (window.INTA && window.INTA.settings && window.INTA.settings.popia === true ? '' : ' hidden') + ' onclick="showPOPIAModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights POPIA</button>'
            + '<button data-inta-rights="lgpd"' + (window.INTA && window.INTA.settings && window.INTA.settings.lgpd === true ? '' : ' hidden') + ' onclick="showLGPDModal()" class="intastellarCookie-settings__privacyLink">Your Privacy Rights LGPD</button>'
            + '<button onClick="showPrivacy()" class="intastellarCookie-settings__privacyLink">Intastellar Solutions, International política de privacidade</button>',
        categories: categories
    };
})();
