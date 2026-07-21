# 🌴🎮 Frostbr00 — Verão & Games

Site pessoal de **Frostbr00** (Abner Salatiel de Oliveira), construído do zero com
**HTML5, CSS3 e JavaScript puro** — sem nenhum framework ou biblioteca externa
(nada de Bootstrap, React, Vue, jQuery, Tailwind etc.).

Este README não é só uma descrição do projeto: ele é um **tutorial completo**,
pensado para quem está começando em desenvolvimento web e quer entender —
passo a passo — como este site foi feito, como ele funciona por dentro, e como
publicar algo parecido no ar gratuitamente usando o GitHub Pages.

🔗 **Site publicado:** `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`
*(o link definitivo é preenchido depois que o GitHub Pages é ativado — veja a
seção [Configurando o GitHub Pages](#-configurando-o-github-pages)).*

---

## 📑 Índice

1. [Objetivo do projeto](#-objetivo-do-projeto)
2. [Tecnologias utilizadas](#-tecnologias-utilizadas)
3. [Estrutura de pastas e arquivos](#-estrutura-de-pastas-e-arquivos)
4. [Como o HTML foi desenvolvido](#-como-o-html-foi-desenvolvido)
5. [Como o CSS foi organizado](#-como-o-css-foi-organizado)
6. [Como o JavaScript foi utilizado](#-como-o-javascript-foi-utilizado)
7. [Como testar o site no seu computador](#-como-testar-o-site-no-seu-computador)
8. [Como criar um repositório no GitHub](#-como-criar-um-repositório-no-github)
9. [Como enviar os arquivos para o GitHub](#-como-enviar-os-arquivos-para-o-github)
10. [Configurando o GitHub Pages](#-configurando-o-github-pages)
11. [Como atualizar o site no futuro](#-como-atualizar-o-site-no-futuro)
12. [Reproduzindo este projeto do zero (guia para iniciantes)](#-reproduzindo-este-projeto-do-zero-guia-para-iniciantes)
13. [Créditos e licença](#-créditos-e-licença)

---

## 🎯 Objetivo do projeto

O objetivo é ter uma página pessoal simples, bonita e responsiva que:

- Apresenta quem é o **Frostbr00** (nick usado na Steam e em outras redes);
- Destaca o **perfil da Steam**, com botão direto para acessá-lo;
- Junta dois temas em uma identidade visual só: **verão/férias** 🌴 e
  **video games** 🎮;
- Mostra uma **galeria de jogos favoritos** com capturas de tela reais de
  partidas jogadas (Rust, No Man's Sky, Red Dead Redemption 2, WRC, Dead by
  Daylight, Counter-Strike 2 e Battlefield);
- Tem botões de acesso rápido para **Steam**, **Discord** e **Instagram**,
  sempre abrindo em uma nova guia;
- Funciona perfeitamente em **celular, tablet e computador**;
- Serve como material de estudo: qualquer pessoa iniciante em programação
  web pode ler este projeto e entender, sem mistério, como cada parte foi
  construída.

Também é, propositalmente, um projeto **sem frameworks**. Isso significa que
tudo o que você vê — o menu que abre no celular, o texto que "digita sozinho",
o carrossel de fotos, as animações ao rolar a página — foi escrito à mão em
JavaScript puro, sem depender de bibliotecas prontas. É uma ótima forma de
aprender os fundamentos da web antes de partir para ferramentas mais
avançadas.

---

## 🧰 Tecnologias utilizadas

| Tecnologia | Para que serve neste projeto |
|---|---|
| **HTML5** | Estrutura e conteúdo da página (textos, imagens, seções, links) |
| **CSS3** | Aparência visual: cores, tipografia, layout responsivo, animações |
| **JavaScript (ES6+)** | Interatividade: menu mobile, carrossel, animações ao rolar, efeito de digitação |
| **Git** | Controle de versão do código |
| **GitHub** | Hospedagem do código-fonte |
| **GitHub Pages** | Hospedagem gratuita do site publicado |

Nenhuma dependência externa (`npm install` de bibliotecas de front-end, CDN de
frameworks, etc.) é necessária. Basta abrir o arquivo `index.html` em um
navegador para o site funcionar.

---

## 🗂 Estrutura de pastas e arquivos

```
frostbr00-steam-site/
│
├── index.html              → Página única do site (todo o conteúdo/HTML)
├── README.md                → Este arquivo: documentação e tutorial
│
├── css/
│   └── style.css            → Todo o estilo visual do site
│
├── js/
│   └── script.js             → Toda a interatividade do site
│
└── assets/
    └── img/                  → Imagens e vídeo usados no site
        ├── verao-1.jpg
        ├── verao-2.jpg
        ├── verao-3.jpg
        ├── setup-pc.jpg
        ├── eu-suv.jpg
        ├── rust-amigos.jpg
        ├── nms-criatura.jpg
        ├── nms-naves.jpg
        ├── rdr2-conversa.jpg
        ├── rdr2-trem.jpg
        ├── wrc-capotei.jpg
        ├── dbd-dead.jpg
        ├── cs2-kdr.jpg
        ├── cs2-clip.mp4
        ├── bf-trio.jpg
        └── bf-esquadrao.jpg
```

### Função de cada arquivo

- **`index.html`** — é a única página do site (um "single page" com várias
  seções: Hero, Sobre, Perfil Steam, Jogos, Verão e Contato, todas na mesma
  página, navegadas por âncoras `#id`).
- **`css/style.css`** — arquivo único de estilo, organizado em blocos
  comentados (reset, header, hero, botões, seções, responsivo).
- **`js/script.js`** — arquivo único de JavaScript, organizado em **funções
  pequenas e independentes**, uma para cada funcionalidade (menu mobile,
  efeito de digitação, animações de scroll, carrossel, botão de voltar ao
  topo, ano automático no rodapé).
- **`assets/img/`** — todas as imagens (fotos de verão, foto do setup, foto
  pessoal, capturas de tela dos jogos) e o clipe de gameplay em vídeo
  (`cs2-clip.mp4`). As imagens foram redimensionadas e comprimidas para
  carregar rápido no navegador.

---

## 🧱 Como o HTML foi desenvolvido

O `index.html` segue uma estrutura **semântica**, ou seja, usa as tags do
HTML5 de acordo com o significado de cada bloco, e não só pela aparência:

- `<header>` → cabeçalho fixo com logo e menu de navegação.
- `<section>` → cada "bloco" da página (Hero, Sobre, Perfil Steam, Jogos,
  Verão, Contato), cada um com um `id` único (`#sobre`, `#steam`, `#jogos`,
  `#verao`, `#contato`) usado pelos links do menu.
- `<article>` → cada card individual dentro da galeria de jogos, pois
  representa um conteúdo "independente" (uma captura de tela + título +
  descrição).
- `<nav>` → a lista de links de navegação do cabeçalho.
- `<footer>` → rodapé com direitos autorais.
- `<img>` com atributo `alt` descritivo em todas as imagens (acessibilidade e
  SEO) e `loading="lazy"` para carregar as imagens só quando o usuário rolar
  até elas (melhora a performance).
- `<video autoplay muted loop playsinline>` para o clipe de gameplay em
  `.mp4` — precisa estar **mudo** (`muted`) para o navegador permitir
  reprodução automática.
- Botões de redes sociais são simplesmente `<a>` (links) estilizados como
  botão, sempre com:
  ```html
  target="_blank" rel="noopener noreferrer"
  ```
  `target="_blank"` abre em uma nova guia; `rel="noopener noreferrer"` é uma
  boa prática de segurança que impede a nova aba de acessar a página de
  origem via `window.opener`.
- Os ícones (Steam, Discord, Instagram) são **SVGs escritos diretamente no
  HTML** (`<svg><path ...></svg>`), então não dependem de nenhum ícone
  externo, fonte de ícones ou biblioteca.

---

## 🎨 Como o CSS foi organizado

O arquivo `css/style.css` foi dividido em blocos, cada um com um comentário
"cabeçalho" (`/* ===== ... ===== */`) indicando o que vem a seguir:

1. **Variáveis (`:root`)** — todas as cores, espaçamentos e transições do
   site são definidos uma única vez em variáveis CSS
   (`--sunset-orange`, `--tropical-teal`, `--bg-deep`, etc.). Isso significa
   que, para trocar a paleta de cores do site inteiro, basta editar os
   valores no topo do arquivo.
2. **Reset básico** — zera margens/paddings padrão do navegador para um
   ponto de partida previsível.
3. **Header/Nav** — cabeçalho fixo (`position: fixed`) com efeito de vidro
   (`backdrop-filter: blur`).
4. **Hero** — a seção de abertura, com imagem de fundo, gradiente escuro por
   cima (para o texto ficar legível) e as folhas de coqueiro decorativas.
5. **Botões/Social** — estilo compartilhado de botão (`.btn`) e uma variação
   por rede social (`.btn-steam`, `.btn-discord`, `.btn-insta`), cada uma com
   gradiente próprio.
6. **Sobre / Perfil Steam / Galeria / Carrossel** — um bloco de CSS para cada
   seção da página, na mesma ordem em que aparecem no HTML.
7. **Footer e botão "voltar ao topo"**.
8. **Media queries (responsivo)** — no final do arquivo, blocos
   `@media (max-width: ...)` ajustam o layout para tablets (900px) e
   celulares (720px e 480px):
   - Nas telas maiores, "Sobre" e a galeria usam grid de várias colunas.
   - Abaixo de 720px, o menu deixa de aparecer na barra e passa a abrir como
     um painel (o famoso "menu hamburguer"), controlado pelo JavaScript.
   - Abaixo de 480px, botões e espaçamentos diminuem para caber melhor na
     tela.

O layout responsivo usa principalmente **CSS Grid** (`display: grid` com
`repeat(auto-fit, minmax(...))` na galeria de jogos) e **Flexbox**
(`display: flex` no cabeçalho e nos botões), que se adaptam automaticamente
ao espaço disponível sem precisar de media queries extras em muitos casos.

---

## ⚙️ Como o JavaScript foi utilizado

Todo o comportamento interativo está em `js/script.js`, sem nenhuma
biblioteca. O arquivo é dividido em **6 funções independentes**, todas
chamadas a partir de um único ponto de entrada:

```js
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initTypedSubtitle();
  initScrollReveal();
  initCarousel();
  initBackToTop();
  initFooterYear();
});
```

1. **`initMobileNav()`** — controla o menu hamburguer: ao clicar no botão,
   alterna (`classList.toggle`) uma classe `open` no menu e `active` no
   próprio botão, o que aciona a animação definida no CSS.
2. **`initTypedSubtitle()`** — cria o efeito de "máquina de escrever" no
   subtítulo do topo, digitando e apagando frases em loop usando
   `setTimeout` recursivo.
3. **`initScrollReveal()`** — usa a API nativa do navegador
   **`IntersectionObserver`** para detectar quando um elemento com a classe
   `.reveal` entra na tela, e então adiciona a classe `.is-visible`
   (o CSS cuida da transição suave de opacidade/posição).
4. **`initCarousel()`** — o carrossel de "Momentos de verão": monta os
   indicadores (bolinhas) dinamicamente, troca de slide com `transform:
   translateX(...)`, tem troca automática a cada 5 segundos
   (`setInterval`), pausa ao passar o mouse por cima, e responde a gestos de
   arrastar o dedo (swipe) no celular usando os eventos `touchstart` e
   `touchend`.
5. **`initBackToTop()`** — mostra/esconde o botão flutuante "↑" conforme o
   usuário rola a página, e faz a rolagem suave até o topo ao clicar.
6. **`initFooterYear()`** — escreve o ano atual no rodapé automaticamente
   com `new Date().getFullYear()`, para o "© 2026" nunca ficar desatualizado.

Todas as funções seguem o mesmo padrão: pegam o(s) elemento(s) pelo `id`,
verificam se existem (`if (!el) return;`) e só então adicionam os
comportamentos — isso evita erros no console caso algum elemento seja
removido do HTML no futuro.

---

## 🖥 Como testar o site no seu computador

Você **não precisa instalar nada** para ver o site funcionando localmente:

### Opção 1 — Abrir direto no navegador
1. Vá até a pasta `frostbr00-steam-site`.
2. Dê duplo clique em `index.html`.
3. O site abre no seu navegador padrão.

### Opção 2 — Usando um servidor local (recomendado)
Alguns recursos (como carregamento de imagens) funcionam de forma mais
parecida com o ambiente real usando um servidor local. Se você tiver Python
instalado:

```bash
cd frostbr00-steam-site
python -m http.server 8080
```

Depois acesse `http://localhost:8080` no navegador.

Se preferir usar o VS Code, a extensão **Live Server** faz isso com um
clique com o botão direito em `index.html` → "Open with Live Server".

---

## 🐙 Como criar um repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login na sua conta.
2. No canto superior direito, clique no **`+`** → **"New repository"**.
3. Preencha:
   - **Repository name**: por exemplo `frostbr00-steam-site`.
   - **Description** (opcional): "Site pessoal de Frostbr00 — verão & games".
   - Marque como **Public** (obrigatório para o GitHub Pages funcionar
     gratuitamente em contas pessoais).
   - **Não** marque "Add a README file" se você já tem os arquivos prontos
     localmente (evita conflito na hora de enviar).
4. Clique em **"Create repository"**.
5. O GitHub vai mostrar um endereço parecido com:
   ```
   https://github.com/SEU-USUARIO/frostbr00-steam-site.git
   ```
   Guarde esse link — ele será usado no próximo passo.

---

## 📤 Como enviar os arquivos para o GitHub

Com o repositório criado, abra um terminal **dentro da pasta do projeto**
(`frostbr00-steam-site`) e rode, um comando de cada vez:

```bash
# 1. Inicializa o Git nesta pasta (se ainda não estiver inicializada)
git init

# 2. Adiciona todos os arquivos do projeto para serem enviados
git add .

# 3. Cria o primeiro "commit" (um registro/checkpoint das mudanças)
git commit -m "Primeira versão do site Frostbr00"

# 4. Renomeia a branch principal para "main" (padrão atual do GitHub)
git branch -M main

# 5. Conecta seu repositório local ao repositório criado no GitHub
git remote add origin https://github.com/SEU-USUARIO/frostbr00-steam-site.git

# 6. Envia (faz o "push") os arquivos para o GitHub
git push -u origin main
```

Depois desse último comando, atualize a página do repositório no GitHub —
todos os arquivos (`index.html`, `css/`, `js/`, `assets/`, `README.md`)
devem aparecer lá.

> 💡 Na primeira vez, o Git pode pedir para você fazer login (usuário e
> senha/token de acesso pessoal do GitHub). Se pedir senha, use um
> **Personal Access Token** (Configurações do GitHub → Developer settings →
> Personal access tokens), não a senha da sua conta.

---

## 🌐 Configurando o GitHub Pages

Depois que o código estiver no GitHub:

1. Abra o repositório no site do GitHub.
2. Vá em **Settings** (Configurações) → menu lateral **Pages**.
3. Em **"Build and deployment"** → **Source**, selecione **"Deploy from a
   branch"**.
4. Em **Branch**, escolha `main` e a pasta `/ (root)` (raiz do projeto, já
   que o `index.html` está na raiz).
5. Clique em **Save**.
6. Aguarde 1 ou 2 minutos. O GitHub mostrará uma mensagem verde com o link
   do site publicado, no formato:
   ```
   https://SEU-USUARIO.github.io/frostbr00-steam-site/
   ```
7. Acesse esse link em uma aba anônima/privada para conferir que está tudo
   funcionando como esperado (imagens carregando, botões abrindo os links
   corretos em nova guia, menu mobile funcionando).

Toda vez que você fizer um novo `git push` para a branch `main`, o GitHub
Pages atualiza o site publicado automaticamente em alguns minutos — não
precisa repetir essa configuração.

---

## 🔄 Como atualizar o site no futuro

Sempre que quiser alterar algo (trocar uma foto, mudar um texto, adicionar
um novo jogo na galeria etc.):

1. Edite os arquivos localmente (`index.html`, `css/style.css`,
   `js/script.js` ou as imagens em `assets/img/`).
2. Teste localmente abrindo o `index.html` de novo no navegador.
3. Quando estiver satisfeito, rode no terminal, dentro da pasta do projeto:
   ```bash
   git add .
   git commit -m "Descreva brevemente o que foi alterado"
   git push
   ```
4. Espere alguns minutos e recarregue o site publicado — a mudança estará
   no ar.

### Adicionando um novo jogo à galeria
1. Coloque a nova imagem em `assets/img/` (nomeie de forma clara, ex.:
   `novo-jogo.jpg`).
2. No `index.html`, dentro da seção `<div class="games-grid">`, copie um
   bloco `<article class="game-card">...</article>` existente e ajuste a
   imagem, o título e a descrição.
3. Salve, teste local, depois `git add` / `commit` / `push` como acima.

---

## 🧑‍🎓 Reproduzindo este projeto do zero (guia para iniciantes)

Se você nunca criou um site e quer aprender fazendo o seu próprio, do
zero, aqui vai o caminho recomendado:

1. **Crie a pasta do projeto** no seu computador, por exemplo
   `meu-site/`.
2. **Crie o arquivo `index.html`** dentro dela, com uma estrutura mínima:
   ```html
   <!DOCTYPE html>
   <html lang="pt-BR">
   <head>
     <meta charset="UTF-8">
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <title>Meu Site</title>
     <link rel="stylesheet" href="css/style.css">
   </head>
   <body>
     <h1>Olá, mundo!</h1>
     <script src="js/script.js"></script>
   </body>
   </html>
   ```
3. **Crie a pasta `css/`** com um arquivo `style.css` vazio, e a pasta
   `js/` com um `script.js` vazio. Abra o `index.html` no navegador para
   confirmar que o "Olá, mundo!" aparece.
4. **Vá adicionando seções aos poucos**: um cabeçalho, uma seção "sobre
   mim", uma galeria de imagens — sempre testando no navegador a cada
   mudança pequena.
5. **Estilize com CSS** uma seção de cada vez: comece pelas cores de fundo
   e fontes, depois parta para o layout (Flexbox/Grid), e só no final
   para detalhes como animações e sombras.
6. **Adicione interatividade com JavaScript** apenas quando o HTML/CSS já
   estiverem prontos — por exemplo, um botão que mostra/esconde um menu.
7. **Publique no GitHub Pages** seguindo as seções
   [Como criar um repositório](#-como-criar-um-repositório-no-github),
   [Como enviar os arquivos](#-como-enviar-os-arquivos-para-o-github) e
   [Configurando o GitHub Pages](#-configurando-o-github-pages) acima.
8. **Compartilhe o link** e continue melhorando aos poucos — um site
   pessoal nunca está "100% pronto", e isso é normal!

Sinta-se à vontade para usar este repositório como referência: abra os
arquivos `index.html`, `css/style.css` e `js/script.js`, leia os
comentários, e tente modificar pequenas partes (uma cor, um texto, uma
imagem) para entender como cada mudança afeta o resultado final.

---

## 📄 Créditos e licença

- **Site e código:** Abner Salatiel de Oliveira (Frostbr00).
- **Imagens e vídeo:** de autoria própria, com autorização do autor para uso
  neste site.
- **Redes:**
  - 🎮 Steam: https://steamcommunity.com/id/Frostbr00/
  - 💬 Discord: https://discord.gg/Q8rTmxxwt4
  - 📷 Instagram: https://www.instagram.com/frostbr00_/

&copy; Abner Salatiel de Oliveira. Todos os direitos reservados sobre o
conteúdo pessoal (textos, fotos e vídeo). O código-fonte pode ser usado como
referência de estudo.
