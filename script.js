/* ==========================================
   CARTINHAS
========================================== */

const cartas = [

    {
        titulo: "Seu sorriso 🌹",

        imagem: "img/seu-sorriso.jpeg",

        texto:
            "Uma das coisas mais bonitas em você é o seu sorriso. " +
            "Ele é algo único e muito especial, capaz de transformar um momento simples " +
            "em algo que fica guardado para sempre na minha memória. " +
            "É impossível não perceber quando você sorri. " +
            "O seu sorriso me faz querer ser uma pessoa melhor. " +
            "Eu amo ver o seu sorriso e saber que eu sou a razão dele."
    },


    {
        titulo: "Seu jeito 🌷",

        imagem: "img/seu-jeito.jpeg",

        texto:
            "Eu gosto muito do seu jeito de ser. " +
            "Da maneira como você fala, das pequenas coisas que você faz " +
            "e até daqueles detalhes que talvez você nem perceba. " +
            "São justamente essas pequenas coisas que fazem você ser tão especial. " +
            "Eu gosto do seu jeito de ser, do seu jeito de falar, do seu jeito de sorrir, " +
            "do seu jeito de me olhar, do seu jeito de me abraçar e do seu jeito de me amar. " +
            "Eu gosto de você do jeitinho que você é. " +
            "Eu quero que você saiba que você é uma pessoa muito importante para mim " +
            "e que eu amo cada mínimo detalhezinho seu, até aqueles que você não gosta."
    },


    {
        titulo: "Seus olhos 🌻",

        imagem: "img/olhos.jpeg",

        texto:
            "Amor, os seus olhos são as joias mais brilhantes que eu já pude ver em toda a minha vida. " +
            "Eu amo a forma como eles brilham enquanto você sorri, " +
            "a forma como eles se iluminam quando você está feliz " +
            "e a forma como eles me fazem sentir quando você olha para mim. " +
            "Os seus olhos parecem ser uma janela para a sua alma " +
            "e eu me sinto sortudo por poder olhar para você e conhecer cada vez mais " +
            "essa garota incrível e extremamente delicada. " +
            "Eu me sinto perdido no brilho do seu olhar e na pureza da sua alma, " +
            "e sinceramente prefiro continuar perdido nessa beleza que é você."
    },


    {
        titulo: "Sua alegria 🌺",

        imagem: "img/alegria.jpeg",

        texto:
            "Sua alegria é muito contagiante. " +
            "Eu me sinto recarregado de energia perto de você " +
            "e tenho vontade de fazer tudo ao seu lado. " +
            "Eu amo a forma como você se diverte com as pequenas coisas da vida " +
            "e como você consegue encontrar alegria mesmo nos momentos mais simples. " +
            "Sua alegria também se torna a minha, " +
            "e eu quero que você saiba que vou sempre querer ver você feliz."
    },


    {
        titulo: "Sua personalidade 🌸",

        imagem: "img/personalidade.jpeg",

        texto:
            "Você é uma pessoa que não precisa tentar ser outra pessoa para ser incrível. " +
            "Seu jeito, suas manias, suas brincadeiras e até suas pequenas peculiaridades " +
            "fazem parte da pessoa maravilhosa que você é. " +
            "Eu amo a forma como você é autêntica e verdadeira " +
            "e como você não tem medo de mostrar quem realmente é. " +
            "Sua personalidade é única e especial, " +
            "e eu me sinto sortudo por poder conhecer cada pedacinho dela. " +
            "Eu quero que você saiba que vou amar você do jeitinho que você é, " +
            "com todas as suas qualidades e defeitos."
    },


    {
        titulo: "O que você significa 💐",

        imagem: "img/especial.jpeg",

        texto:
            "Talvez eu nunca consiga colocar exatamente em palavras tudo aquilo " +
            "que você significa para mim. Mas posso dizer uma coisa: " +
            "ter você na minha vida é algo que eu valorizo muito. " +
            "E espero que você nunca esqueça o quanto é especial. " +
            "Eu aprendi muitas coisas com você e quero continuar aprendendo, " +
            "fazendo coisas ao seu lado e crescendo juntos. " +
            "Você sabe que eu estou aqui para tudo que precisar. " +
            "Eu quero estar ao seu lado, cuidar de você e construir muitos momentos especiais juntos. " +
            "Eu amo muito você, Daiane. ❤️"
    }

];


/* ==========================================
   ABRIR CARTA
========================================== */

function abrirCarta(index) {

    const carta = cartas[index];

    if (!carta) {
        return;
    }


    const modal =
        document.getElementById("modal");

    const imagem =
        document.getElementById("imagemCarta");

    const titulo =
        document.getElementById("tituloCarta");

    const texto =
        document.getElementById("textoCarta");


    /* ======================================
       COLOCA AS INFORMAÇÕES
    ====================================== */

    titulo.textContent =
        carta.titulo;

    texto.textContent =
        carta.texto;


    /*
     * Mostra novamente a imagem.
     * Isso é importante caso a carta anterior
     * tenha apresentado erro.
     */

    imagem.style.display = "block";

    imagem.src = carta.imagem;

    imagem.alt = carta.titulo;


    /* ======================================
       ABRE O MODAL
    ====================================== */

    modal.classList.add("active");

    document.body.style.overflow = "hidden";


    /* ======================================
       CORAÇÕES
    ====================================== */

    criarCoracoes(15);

}


/* ==========================================
   ERRO NA IMAGEM
========================================== */

document
    .getElementById("imagemCarta")
    .addEventListener(
        "error",
        function () {

            this.alt =
                "Imagem não encontrada";

            this.style.display =
                "none";

        }
    );


/* ==========================================
   FECHAR CARTA
========================================== */

function fecharCarta() {

    const modal =
        document.getElementById("modal");

    modal.classList.remove("active");

    document.body.style.overflow =
        "";

}


/* ==========================================
   FECHAR CLICANDO FORA
========================================== */

document
    .getElementById("modal")
    .addEventListener(
        "click",
        function (event) {

            if (
                event.target === this
            ) {

                fecharCarta();

            }

        }
    );


/* ==========================================
   FECHAR COM ESC
========================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            fecharCarta();

        }

    }
);


/* ==========================================
   FRASES
========================================== */

const frases = [

    "Daiane, entre todas as estrelas do céu, você ainda seria a minha favorita. ✨",

    "Se carinho pudesse ser transformado em estrelas, eu encheria o céu inteiro com elas para você. 🌌",

    "Você é uma daquelas pessoas que tornam os momentos simples em memórias especiais. ❤️",

    "Se eu pudesse guardar um momento para sempre, provavelmente escolheria um ao seu lado. 💕",

    "Tem pessoas que passam pela nossa vida. E tem pessoas que deixam luz por onde passam. Você é uma delas. ✨",

    "Meu lugar favorito não precisa ser um lugar bonito. Basta ter você por perto. 🌷",

    "Você consegue ser especial sem nem precisar tentar. E talvez seja justamente isso que torna você tão incrível. 💖",

    "Se cada pensamento bonito que tenho sobre você virasse uma estrela, o céu estaria completamente iluminado. 🌟",

    "Algumas pessoas são como flores: deixam o mundo mais bonito simplesmente por existirem. 🌸",

    "Você é uma daquelas pequenas grandes coisas que fazem a vida ficar mais bonita. ❤️",

    "Se eu tivesse que escolher uma constelação para representar você, criaria uma nova só para isso. 🌌",

    "Entre tantos caminhos e coincidências, fico feliz que a vida tenha colocado você no meu caminho. 💕",

    "Seu sorriso merece um lugar entre as coisas mais bonitas que existem. 🌹",

    "Talvez o universo tenha muitas estrelas, mas nenhuma delas é igual a você. ✨",

    "Você é uma lembrança bonita mesmo quando ainda está acontecendo. 💗"

];


/* ==========================================
   GERAR FRASE
========================================== */

function gerarFrase() {

    const elemento =
        document.getElementById("frase");


    /* Escolhe uma frase aleatória */

    const indice =
        Math.floor(
            Math.random() *
            frases.length
        );


    /* Efeito de desaparecimento */

    elemento.style.opacity =
        "0";


    setTimeout(
        function () {

            elemento.textContent =
                frases[indice];

            elemento.style.opacity =
                "1";

        },
        200
    );


    /* Explosão de corações */

    criarCoracoes(35);

}


/* ==========================================
   CRIAR CORAÇÕES
========================================== */

function criarCoracoes(
    quantidade = 20
) {

    const container =
        document.getElementById(
            "hearts-container"
        );


    const tipos = [

        "❤️",
        "💕",
        "💖",
        "💗",
        "💓",
        "💘",
        "💝"

    ];


    for (
        let i = 0;
        i < quantidade;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.classList.add(
            "heart"
        );


        /* Coração aleatório */

        heart.textContent =
            tipos[
                Math.floor(
                    Math.random() *
                    tipos.length
                )
            ];


        /* Posição */

        heart.style.left =
            Math.random() *
            100 +
            "vw";


        heart.style.bottom =
            Math.random() *
            20 +
            "vh";


        /* Tamanho */

        heart.style.fontSize =
            15 +
            Math.random() *
            25 +
            "px";


        /* Velocidade */

        heart.style.animationDuration =
            1.5 +
            Math.random() *
            2 +
            "s";


        /* Movimento horizontal */

        heart.style.setProperty(
            "--moveX",

            Math.random() *
            300 -
            150 +
            "px"
        );


        container.appendChild(
            heart
        );


        /* Remove depois */

        setTimeout(
            function () {

                heart.remove();

            },
            4000
        );

    }

}


/* ==========================================
   BOTÃO "ENTRAR NO JARDIM"
========================================== */

function mostrarFlores() {

    const jardim =
        document.getElementById(
            "jardim"
        );


    jardim.scrollIntoView({

        behavior: "smooth"

    });


    criarCoracoes(15);

}


/* ==========================================
   CLIQUES NA PÁGINA
========================================== */

document.addEventListener(
    "click",
    function (event) {

        const clicouEmBotao =
            event.target.closest(
                "button"
            );


        const clicouEmFlor =
            event.target.closest(
                ".flower-card"
            );


        /*
         * Pequena quantidade de
         * corações em cliques comuns.
         */

        if (
            !clicouEmBotao &&
            !clicouEmFlor
        ) {

            if (
                Math.random() < 0.25
            ) {

                criarCoracoes(5);

            }

        }

    }
);