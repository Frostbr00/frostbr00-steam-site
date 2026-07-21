/* =========================================================
   FROSTBR00 — Verão & Games
   JavaScript puro (sem bibliotecas externas)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initTypedSubtitle();
  initScrollReveal();
  initCarousel();
  initBackToTop();
  initFooterYear();
});

/* ---------------------------------------------------------
   1) Menu mobile (hamburger)
   --------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.classList.toggle("active", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Fecha o menu ao clicar em um link (útil no mobile)
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------------------------------------------------------
   2) Efeito de "máquina de escrever" no subtítulo do hero
   --------------------------------------------------------- */
function initTypedSubtitle() {
  const el = document.getElementById("typedText");
  if (!el) return;

  const frases = [
    "Sobrevivendo no Rust, explorando em No Man's Sky.",
    "Rally, tiro e muita zoeira com o esquadrão.",
    "Sol, piscina e boas vibrações o ano inteiro.",
    "Steam, Discord e Instagram — bora se conectar?"
  ];

  let fraseIndex = 0;
  let charIndex = 0;
  let apagando = false;

  function tick() {
    const fraseAtual = frases[fraseIndex];

    if (!apagando) {
      charIndex++;
      el.textContent = fraseAtual.slice(0, charIndex);
      if (charIndex === fraseAtual.length) {
        apagando = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      charIndex--;
      el.textContent = fraseAtual.slice(0, charIndex);
      if (charIndex === 0) {
        apagando = false;
        fraseIndex = (fraseIndex + 1) % frases.length;
      }
    }

    setTimeout(tick, apagando ? 35 : 55);
  }

  tick();
}

/* ---------------------------------------------------------
   3) Animação de revelar ao rolar a página
   --------------------------------------------------------- */
function initScrollReveal() {
  const alvos = document.querySelectorAll(".reveal");
  if (!alvos.length) return;

  if (!("IntersectionObserver" in window)) {
    alvos.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observer.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  alvos.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   4) Carrossel "Momentos de verão"
   --------------------------------------------------------- */
function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsWrap = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (!track || !dotsWrap) return;

  const slides = Array.from(track.children);
  let index = 0;
  let autoTimer = null;

  // Cria os indicadores (dots)
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot-btn" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Ir para a foto " + (i + 1));
    dot.addEventListener("click", () => irPara(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function irPara(novoIndex) {
    index = (novoIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  }

  function proximo() { irPara(index + 1); }
  function anterior() { irPara(index - 1); }

  nextBtn?.addEventListener("click", () => { proximo(); reiniciarAuto(); });
  prevBtn?.addEventListener("click", () => { anterior(); reiniciarAuto(); });

  function reiniciarAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(proximo, 5000);
  }
  reiniciarAuto();

  // Pausa o autoplay quando o mouse está sobre o carrossel
  const carousel = document.getElementById("carousel");
  carousel?.addEventListener("mouseenter", () => clearInterval(autoTimer));
  carousel?.addEventListener("mouseleave", reiniciarAuto);

  // Suporte a swipe (touch) no celular
  let touchStartX = 0;
  track.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener("touchend", (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) {
      delta < 0 ? proximo() : anterior();
      reiniciarAuto();
    }
  });
}

/* ---------------------------------------------------------
   5) Botão "voltar ao topo"
   --------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 600);
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------------------------------------------------
   6) Ano dinâmico no rodapé
   --------------------------------------------------------- */
function initFooterYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}
