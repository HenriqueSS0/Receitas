# 📚 Documentação Técnica (Guia de Estudos)

Bem-vindo ao "livro de receitas" do nosso código! Se você está começando a programar agora ou quer entender técnicas avançadas de como transformar um site comum em uma experiência *premium*, este documento é para você. 

Aqui vamos explicar o código desde o **básico do básico** até as partes de **animação e lógica avançada**. Pegue um café (ou um pedaço de torta) e vamos lá!

---

## 🟢 Parte 1: O Básico do Básico (HTML)

O arquivo `index.html` é o esqueleto de tudo. Ele diz ao navegador quais peças existem, mas não como elas devem se parecer (isso é trabalho do CSS).

### 1. A Cabeça e o Corpo
O HTML é dividido em duas partes principais:
* `<head>` (A cabeça): Aqui colocamos as coisas "invisíveis" que o navegador precisa saber. Importamos as fontes do Google (DM Serif e Inter), chamamos o CSS do Bootstrap (um kit de ferramentas pronto) e conectamos o nosso próprio `css.css`.
* `<body>` (O corpo): Tudo que você *vê* na tela está aqui. Ele é dividido em `<section>` (Seções). Cada parte do site (Hero, Sabores, Aplicativo) é uma seção para manter o código organizado.

### 2. IDs e Âncoras (Navegação)
Você vai notar que cada seção tem um `id`, como `<section id="explore">`. 
No nosso rodapé (footer), temos botões assim: `<a href="#explore">`. Isso cria uma "âncora". Quando clicado, o navegador procura o ID correspondente e desliza a página até lá automaticamente!

---

## 🟡 Parte 2: Construindo Layouts com Bootstrap (Intermediário)

Fazer um site ficar bom no Celular e no Computador ao mesmo tempo é difícil. Por isso usamos o **Bootstrap**. Ele fornece um sistema de "Grids" (grades) que divide a tela em 12 fatias verticais invisíveis.

### 1. O Sistema de Colunas (`row` e `col`)
Sempre seguimos esta regra no HTML:
1. `<div class="container">` (Limita a largura máxima para não ficar esticado na TV).
2. `<div class="row">` (Cria uma "linha" imaginária).
3. `<div class="col-lg-6">` (Cria uma coluna que ocupa 6 das 12 fatias da tela... ou seja, **metade** da tela).

**O grande segredo da responsividade:**
Você vai ver classes como `col-12 col-lg-6`. O que isso significa?
* `col-12`: "Em telas pequenas (celulares), ocupe todas as 12 fatias (100% do espaço)".
* `col-lg-6`: "Mas se a tela for Larga (`lg` = Large/Desktops), mude e ocupe apenas 6 fatias (50%)".
Isso faz os textos e imagens ficarem **um embaixo do outro** no celular, e **um do lado do outro** no computador!

### 2. Classes Utilitárias do Bootstrap
Ao invés de escrever CSS no arquivo `css.css` para cada bobeirinha, usamos classes prontas:
* `mt-5`: Coloca uma Margem no Topo (Margin-Top) tamanho 5. Afasta o elemento do que está em cima.
* `text-center text-lg-start`: No celular o texto é centralizado. No computador (`lg`), ele fica alinhado à esquerda (`start`).
* `d-none d-lg-block`: `d-none` (Display None) esconde o elemento. `d-lg-block` faz ele reaparecer no computador. Usamos isso para elementos decorativos que poluem a tela do celular.

---

## 🟠 Parte 3: Truques Visuais em CSS (Avançado)

No arquivo `css.css` e em algumas tags `style=""` no HTML, fizemos magias pesadas.

### 1. Lidando com Imagens (O problema do "Corte")
Como fazer uma imagem caber numa caixa sem parecer esticada ou cortada?
* **`object-fit: cover;`**: A imagem cobre **toda** a caixa. Se a imagem e a caixa tiverem formatos diferentes, o navegador **corta** as bordas da imagem. Usado no fundo da tela inicial.
* **`object-fit: contain;`**: A imagem é espremida/ajustada até caber **100% inteira** dentro da caixa, não importa o formato. Nunca corta a imagem, mas pode deixar faixas vazias em volta. Usamos isso para ajustar o celular do aplicativo sem cortar a imagem!

### 2. O Falso Celular (Mockup de CSS)
Na seção "Aplicativo", nós não colamos a imagem de um celular pronto. Nós desenhamos o celular em CSS puro ao redor da imagem `app.webp`!
```html
<div class="phone-frame position-relative" style="width: 260px; height: 540px; border-radius: 40px; border: 12px solid #1a1a1a; overflow: hidden;">
```
* `width` e `height`: Definem a proporção clássica e alta de um smartphone.
* `border-radius: 40px`: Arredonda os cantos imitando o hardware.
* `border: 12px solid #1a1a1a`: Cria a carcaça de plástico/metal preto ao redor da "tela".
* `overflow: hidden`: Regra mágica! Qualquer coisa (como a imagem quadrada) que passar dos cantos arredondados do celular, é "cortada" e ocultada, garantindo que a imagem não saia da tela do celular.
* **A Dynamic Island:** Colocamos uma pequena `div` preta absoluta no topo-centro (`top-0 start-50 translate-middle-x`) para desenhar a área da câmera do iPhone. 

### 3. Gradientes para Legibilidade
Na seção Comunidade (Imagem do Restaurante), tínhamos uma imagem de fundo, mas o texto não dava pra ler direito. 
Solução: Colocamos uma `div` invisível em cima da imagem com `background: linear-gradient(90deg, #07120c 0%, rgba(7,18,12,0.7) 40%, transparent 100%);`. 
Isso cria um esfumaçado escuro na esquerda (onde fica o texto) e totalmente transparente na direita (para você ver o restaurante).

---

## 🔴 Parte 4: JavaScript e GSAP (Nível Jedi)

O arquivo `js.js` traz a página à vida. 

### 1. A Biblioteca GSAP (ScrollTrigger)
Usamos o GSAP para criar animações de rolagem. A lógica básica é:
```javascript
gsap.from(".elemento", {
    scrollTrigger: { trigger: ".elemento", start: "top 85%" },
    y: 50, opacity: 0, duration: 1
});
```
* **O que isso faz?** `gsap.from` diz: "Quando a página carregar, pegue esse elemento, jogue ele 50 pixels para baixo (`y: 50`) e deixe-o invisível (`opacity: 0`)."
* **Como ele entra?** O `ScrollTrigger` entra em cena. Ele fica vigiando. Quando o topo do elemento (`top`) atingir a marca de `85%` da tela do usuário, ele anula aquele `y:50` e `opacity:0`, fazendo o elemento flutuar para a posição original (y:0, opacity: 1) durando `1 segundo`. 
* Isso dá o efeito cinematográfico dos itens "nascendo" enquanto você rola o mouse.

### 2. Responsividade nas Animações (`gsap.matchMedia`)
Celulares são mais fracos e o dedo sobe/desce a tela muito rápido. Se colocarmos animações laterais ou muito complexas, o celular trava ou causa "encavalamento" da tela.
A solução foi usar `gsap.matchMedia()`:
* **`mm.add("(min-width: 992px)", () => { ... })`**: Executa animações complexas (itens vindo da esquerda, da direita, girando) **apenas no Desktop**.
* **`mm.add("(max-width: 991px)", () => { ... })`**: Executa animações super simples e leves (apenas fade de baixo para cima `y: 30`) para o celular fluir a 60 frames por segundo.

### 3. Modais Dinâmicos (Evitando repetição de código)
Na seção "Sabores", temos vários pratos. Ao clicar neles, abre um "Modal" (um pop-up) gigante.
Imagina ter que programar 10 pop-ups no HTML, um para cada prato? O código ficaria gigante!
O que fizemos: Programamos **Apenas 1 pop-up vazio** no HTML (`id="recipeModal"`).
No JavaScript, quando o usuário clica em uma receita (`.recipe-card`):
1. O JS olha para o prato clicado e extrai seus dados (Qual a imagem? Qual o título do H4? Qual o tempo escrito no `.meta-text`?).
2. Ele "injeta" esses dados no nosso pop-up vazio via `document.getElementById('...').innerText = tituloExtraido;` e `document.getElementById('...').src = imagemExtraida;`.
3. Mágica! Com 20 linhas de JavaScript, nosso site suporta 1.000 receitas, todas reaproveitando a mesma tela de pop-up!

---
**Conclusão:** Cada linha de código aqui tem um propósito claro: manter o site leve (com WebP), perfeitamente ajustado a qualquer tela (Bootstrap) e maravilhoso aos olhos (CSS Custom e GSAP). Explore o código, mude valores, "quebre" coisas e veja como elas funcionam. Bons estudos! 💻✨
