/* 
========================================================================================
   LÓGICA PRINCIPAL DO SITE DE RECEITAS
   Aqui explicaremos o que CADA LINHA de código faz, como e porquê.
========================================================================================
*/

// O evento 'DOMContentLoaded' é acionado pelo navegador assim que todo o HTML foi lido.
// Precisamos escutar esse evento para não tentar manipular elementos que ainda não nasceram.
document.addEventListener('DOMContentLoaded', () => {
    
    // Imprime uma mensagem no console (F12) para sabermos que o script iniciou com sucesso.
    console.log('Receitas App Loaded');

    /* ---------------------------------------------------------
       1. LÓGICA DA BARRA DE NAVEGAÇÃO (Navbar)
    --------------------------------------------------------- */
    // Busca a barra de navegação no HTML usando a classe CSS '.navbar'.
    const navbar = document.querySelector('.navbar');

    // Escuta o evento 'scroll' (rolagem) da janela inteira do navegador (window).
    window.addEventListener('scroll', () => {
        
        // Verifica se o eixo Y de rolagem (de cima para baixo) passou de 50 pixels.
        if (window.scrollY > 50) {
            // Se sim, adiciona a classe 'scrolled'. No CSS, essa classe deixa a navbar escura.
            navbar.classList.add('scrolled');
        } else {
            // Se o usuário rolou de volta para o topo (menos de 50px), remove a classe.
            // Isso faz a navbar voltar a ficar transparente.
            navbar.classList.remove('scrolled');
        }
    });

    /* ---------------------------------------------------------
       2. LÓGICA DO CARROSSEL DE RECEITAS
    --------------------------------------------------------- */
    // Busca o contêiner do carrossel pelo seu ID único.
    const carousel = document.getElementById('recipe-carousel');
    
    // Busca o botão (seta para a direita) que fará o carrossel andar.
    const scrollRightBtn = document.getElementById('scroll-right-btn');

    // O 'if' verifica se ambos (o carrossel e o botão) existem nesta página.
    // Isso evita o erro "Cannot read property of null" caso estejamos em uma página sem carrossel.
    if (carousel && scrollRightBtn) {
        
        // Adiciona o ouvinte de 'click' na seta para a direita.
        scrollRightBtn.addEventListener('click', () => {
            
            // scrollWidth: A largura total oculta do carrossel (ex: 2000px).
            // clientWidth: A largura visível atual da caixa na tela (ex: 800px).
            // A subtração nos dá exatamente quantos pixels ainda podemos rolar até bater no fim.
            const maxScroll = carousel.scrollWidth - carousel.clientWidth;
            
            // Se a rolagem atual (scrollLeft) for maior ou igual ao máximo possível (margem de 10px)...
            if (carousel.scrollLeft >= maxScroll - 10) {
                // Chegamos no final! Então voltamos a rolagem para 0 (início).
                carousel.scrollLeft = 0;
            } else {
                // Se ainda há espaço, soma 300 pixels à rolagem atual.
                // Isso empurra a barra de rolagem horizontalmente (mais ou menos 1 card inteiro).
                carousel.scrollLeft += 300; 
            }
        });
    }

    /* ---------------------------------------------------------
       3. LÓGICA DO MODAL (POP-UP) DINÂMICO
    --------------------------------------------------------- */
    // Pega todos os cartões de receita da tela (Retorna uma NodeList, parecida com um Array).
    const recipeCardsAll = document.querySelectorAll('.recipe-card'); 
    
    // Pega o contêiner mestre do pop-up (Modal) que está escondido no final do HTML.
    const recipeModalEl = document.getElementById('recipeModal'); 
    
    // Se o modal existe no HTML e se achamos 1 ou mais cartões de receita...
    if (recipeModalEl && recipeCardsAll.length > 0) {
        
        // Cria uma "instância" oficial do Bootstrap Modal. Isso permite darmos comandos como "show()".
        const modalInstance = new bootstrap.Modal(recipeModalEl);
        
        // Guarda as referências dos "buracos" vazios dentro do modal onde injetaremos os textos.
        const modalTitle = document.getElementById('modalRecipeTitle'); // Onde vai o Título
        const modalImg = document.getElementById('modalRecipeImg'); // Onde vai a Foto
        const modalTime = document.getElementById('modalRecipeTime'); // Onde vai o Tempo
        const modalBadge = document.getElementById('modalRecipeBadge'); // Onde vai o Tipo

        // Para cada cartão de receita que o "querySelectorAll" encontrou...
        recipeCardsAll.forEach(card => {
            
            // ...vamos pendurar um ouvinte de clique nele.
            card.addEventListener('click', () => {
                
                // PASSO 1: Extrair os dados do cartão clicado
                // O que é o 'const'? É a criação de uma "variável", uma caixinha na memória para guardar uma informação que não vai mudar.
                // O que é 'card.querySelector'? O 'querySelector' é uma ferramenta do JavaScript que funciona como um detetive. 
                // Ele "procura" dentro do 'card' (nosso prato clicado) por um elemento que tenha a classe '.recipe-title'.
                // O que é '.innerText'? Depois que o detetive acha o elemento, o '.innerText' extrai SOMENTE as palavras
                // humanas que estão escritas lá dentro (ignorando os códigos HTML).
                const title = card.querySelector('.recipe-title').innerText;
                
                // Aqui usamos o '.src'. Diferente de textos (innerText), as imagens têm um "Source" (Origem/Caminho).
                // O detetive acha a tag <img> e nós pegamos a URL da foto pra guardarmos na nossa caixinha 'imgSrc'.
                const imgSrc = card.querySelector('.recipe-card-img').src;
                
                // Pegando os metadados (tempo de preparo) e o rótulo (badge: vegano, glúten free).
                // Da mesma forma, procuramos o elemento pela classe e arrancamos o texto dele.
                const timeStr = card.querySelector('.recipe-meta').innerText;
                const badgeStr = card.querySelector('.recipe-badge').innerText;

                // PASSO 2: Preencher o modal vazio.
                // O 'if(modalTitle)' testa: "Essa caixinha de destino realmente existe na tela?". Isso previne "bugs" quebrando o site.
                // 'modalTitle.innerText =' diz: "Pegue esse elemento do pop-up vazio e injete o texto da nossa caixinha 'title' dentro dele".
                // '.replace' é usado porque se o título for longo e tiver um "Enter" (\n), nós o trocamos por um "Espaço" em branco.
                if(modalTitle) modalTitle.innerText = title.replace('\n', ' ');
                
                // Injeta a foto extraída no 'src' (Caminho da Imagem) do pop-up.
                if(modalImg) modalImg.src = imgSrc;
                
                // '.trim()' é um truque clássico: ele corta espaços em branco acidentais que possam existir antes ou depois da palavra.
                if(modalTime) modalTime.innerText = timeStr.trim();
                if(modalBadge) modalBadge.innerText = badgeStr;
                
                // Após injetar todos os 4 dados, pedimos ao Bootstrap para exibir o pop-up na tela!
                modalInstance.show();
            });
        });
    }

    /* ---------------------------------------------------------
       4. LÓGICA DE ANIMAÇÕES GSAP E SCROLLTRIGGER
    --------------------------------------------------------- */
    // Verifica se a variável global 'gsap' existe (garante que importamos o script no HTML).
    if (typeof gsap !== 'undefined') {
        
        // O matchMedia serve para criar animações condicionais (Ex: se for celular, anime diferente).
        let mm = gsap.matchMedia();

        /* --- MODO DESKTOP (Telas com no mínimo 992px de largura) --- */
        mm.add("(min-width: 992px)", () => {
            
            // .from significa "Anima a partir DESTE estado PARA o estado original".
            // Aqui pegamos tudo (>) dentro da col-lg-8 da hero-section.
            // x: -100 diz que eles devem nascer 100 pixels afundados à esquerda.
            // opacity: 0 os faz nascer invisíveis.
            // stagger: 0.2 faz com que cada texto (H1, p, botões) anime 0.2s DEPOIS do anterior.
            gsap.from(".hero-section .col-lg-8 > *", { x: -100, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power3.out" });
            
            // A imagem da massa gigante na direita nasce da direita (x: 100) com delay de 0.3s.
            gsap.from(".hero-section .position-absolute.end-0", { x: 100, opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.3 });
            
            // A navbar desce do teto (y: -100) por último (delay de 1.2s).
            gsap.from(".navbar > .container", { y: -100, opacity: 0, duration: 1, ease: "power3.out", delay: 1.2 });

            // Inicia os ScrollTriggers (Animações que só ocorrem quando a pessoa chega na seção).
            if (typeof ScrollTrigger !== 'undefined') {
                // Registra o plugin para o GSAP reconhecer os gatilhos.
                gsap.registerPlugin(ScrollTrigger);

                // gatilho: ".essence-section". Início: "top 50%" (topo da seção atinge o meio da tela).
                // toggleActions: "tocar(play) ignorar(none) ignorar(none) reverter(reverse)".
                // Isso faz a animação voltar para trás se o usuário subir pro topo do site novamente.
                gsap.from(".essence-section .col-lg-3 img", { scrollTrigger: { trigger: ".essence-section", start: "top 50%", toggleActions: "play none none reverse" }, x: -50, opacity: 0, duration: 1, ease: "power3.out" });
                
                // Anima os textos do meio subindo do chão (y: 30) em cascata (stagger 0.1).
                gsap.from(".essence-section .col-lg-5 > *", { scrollTrigger: { trigger: ".essence-section", start: "top 50%", toggleActions: "play none none reverse" }, y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
                
                // Anima a imagem da direita vindo da direita (x: 50).
                gsap.from(".essence-section .col-lg-4 img", { scrollTrigger: { trigger: ".essence-section", start: "top 50%", toggleActions: "play none none reverse" }, x: 50, opacity: 0, duration: 1, ease: "power3.out" });

                // O mesmo princípio de scroll acima é replicado para todas as outras seções do site...
                gsap.from(".explore-section .col-lg-4 > *", { scrollTrigger: { trigger: ".explore-section", start: "top 50%", toggleActions: "play none none reverse" }, x: -50, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
                gsap.from(".explore-section .recipe-card", { scrollTrigger: { trigger: ".explore-section", start: "top 50%", toggleActions: "play none none reverse" }, x: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out" });

                gsap.from(".app-section .col-lg-5 > *", { scrollTrigger: { trigger: ".app-section", start: "top 50%", toggleActions: "play none none reverse" }, y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
                gsap.from(".app-section .col-lg-4 .phone-frame", { scrollTrigger: { trigger: ".app-section", start: "top 50%", toggleActions: "play none none reverse" }, y: 50, opacity: 0, duration: 1, ease: "power3.out" });

                gsap.from(".community-section .col-lg-6 > *", { scrollTrigger: { trigger: ".community-section", start: "top 50%", toggleActions: "play none none reverse" }, y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
            }
        });

        /* --- MODO MOBILE (Telas menores que 991px de largura) --- */
        mm.add("(max-width: 991px)", () => {
            
            // No celular, removemos as animações de eixo "x" (lateral). O celular é estreito,
            // deslizar pela lateral quebra o tamanho da tela e trava a taxa de atualização (FPS).
            // Trocamos tudo por deslizes sutis pelo eixo "y" (vertical).
            gsap.from(".hero-section .col-lg-8 > *", { y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" });
            gsap.from(".navbar > .container", { y: -50, opacity: 0, duration: 1, ease: "power3.out", delay: 0.5 });

            if (typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);

                // Criamos um Array (uma lista guardada em colchetes) com todos os seletores CSS
                // de blocos que queremos animar ao rolar no celular.
                const mobileElements = [
                    ".essence-section .col-lg-3 img",
                    ".essence-section .col-lg-5",
                    ".essence-section .col-lg-4 img",
                    ".explore-section .col-lg-4",
                    ".explore-section .recipe-card",
                    ".app-section .col-lg-5",
                    ".app-section .col-lg-4 .phone-frame",
                    ".community-section .col-lg-6"
                ];

                // o .forEach varre a lista acima item por item. O 'selector' é o nome da classe.
                mobileElements.forEach(selector => {
                    // Seleciona na tela os elementos daquela classe específica
                    const elements = document.querySelectorAll(selector);
                    
                    // Varre cada elemento encontrado
                    elements.forEach(el => {
                        
                        // Executa a animação GSAP.
                        gsap.from(el, {
                            // "top 85%" - Como a tela é pequena, queremos que anime assim que
                            // o topo da div atingir a marca de 85% da tela (base do celular).
                            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
                            // Nasce debaixo (y: 30) para cima (0).
                            y: 30, opacity: 0, duration: 0.8, ease: "power2.out"
                        });
                    });
                });
            }
        });
    }
});
