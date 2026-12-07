document.documentElement.classList.add('js');

/* ---------- header: sombra, cor e recolher ao descer (mobile) ---------- */
const topo = document.querySelector<HTMLElement>('[data-topo]');
if (topo) {
  let ultimoY = window.scrollY;
  let quadro = 0;

  const aoRolar = () => {
    quadro = 0;
    const y = window.scrollY;
    const menuAberto =
      document.querySelector('[data-menu]')?.getAttribute('aria-expanded') === 'true';

    topo.toggleAttribute('data-rolado', y > 24);

    if (y < 160 || y < ultimoY || menuAberto) {
      topo.removeAttribute('data-escondido');
    } else if (y > ultimoY + 8) {
      topo.setAttribute('data-escondido', '');
    }

    ultimoY = y;
  };

  aoRolar();
  window.addEventListener(
    'scroll',
    () => {
      if (!quadro) quadro = requestAnimationFrame(aoRolar);
    },
    { passive: true },
  );

  topo.addEventListener('focusin', () => topo.removeAttribute('data-escondido'));
}

/* ---------- menu mobile ---------- */
const botaoMenu = document.querySelector<HTMLButtonElement>('[data-menu]');
const nav = document.querySelector<HTMLElement>('[data-nav]');

if (botaoMenu && nav) {
  const fechar = () => {
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu de navegação');
    nav.removeAttribute('data-aberto');
  };

  botaoMenu.addEventListener('click', () => {
    const aberto = botaoMenu.getAttribute('aria-expanded') === 'true';
    if (aberto) {
      fechar();
      return;
    }
    botaoMenu.setAttribute('aria-expanded', 'true');
    botaoMenu.setAttribute('aria-label', 'Fechar menu de navegação');
    nav.setAttribute('data-aberto', '');
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', fechar));
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') fechar();
  });
}

/* ---------- barra de progresso ---------- */
const barra = document.querySelector<HTMLElement>('[data-progresso]');
if (barra) {
  const atualizarBarra = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const valor = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
    barra.style.setProperty('--progresso', String(valor));
  };
  atualizarBarra();
  window.addEventListener('scroll', atualizarBarra, { passive: true });
  window.addEventListener('resize', atualizarBarra);
}

/* ---------- CTA flutuante ---------- */
const flutuante = document.querySelector<HTMLElement>('.cta-flutuante');
if (flutuante) {
  const atualizarFlutuante = () => {
    flutuante.toggleAttribute('data-visivel', window.scrollY > 320);
  };
  atualizarFlutuante();
  window.addEventListener('scroll', atualizarFlutuante, { passive: true });

  const mapa = document.querySelector<HTMLElement>('[data-mapa]');
  if (mapa && 'IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          flutuante.toggleAttribute('data-oculto', entrada.isIntersecting);
        });
      },
      { threshold: 0.25 },
    );
    observador.observe(mapa);
  }
}

/* ---------- reveals ---------- */
const alvos = document.querySelectorAll<HTMLElement>('[data-reveal]');
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (alvos.length > 0 && !reduzirMovimento && 'IntersectionObserver' in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('is-visivel');
        observador.unobserve(entrada.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
  );
  alvos.forEach((alvo) => observador.observe(alvo));
} else {
  alvos.forEach((alvo) => alvo.classList.add('is-visivel'));
}

/* ---------- movimento (ponteiro fino, sem reduced motion) ---------- */
const ponteiroFino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const podeAnimar = ponteiroFino && !reduzirMovimento;

if (podeAnimar) {
  document.querySelectorAll<HTMLElement>('.botao').forEach((botao) => {
    let quadro = 0;

    botao.addEventListener('pointermove', (evento) => {
      const caixa = botao.getBoundingClientRect();
      const dx = evento.clientX - (caixa.left + caixa.width / 2);
      const dy = evento.clientY - (caixa.top + caixa.height / 2);
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        botao.style.setProperty('--mx', `${(dx / caixa.width) * 10}px`);
        botao.style.setProperty('--my', `${(dy / caixa.height) * 6}px`);
      });
    });

    const soltar = () => {
      cancelAnimationFrame(quadro);
      botao.style.setProperty('--mx', '0px');
      botao.style.setProperty('--my', '0px');
    };

    botao.addEventListener('pointerleave', soltar);
    botao.addEventListener('blur', soltar);
  });

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((cartao) => {
    let quadro = 0;

    cartao.addEventListener('pointermove', (evento) => {
      const caixa = cartao.getBoundingClientRect();
      const x = (evento.clientX - caixa.left) / caixa.width - 0.5;
      const y = (evento.clientY - caixa.top) / caixa.height - 0.5;
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        cartao.style.setProperty('--ry', `${x * 5}deg`);
        cartao.style.setProperty('--rx', `${-y * 5}deg`);
      });
    });

    cartao.addEventListener('pointerleave', () => {
      cancelAnimationFrame(quadro);
      cartao.style.setProperty('--rx', '0deg');
      cartao.style.setProperty('--ry', '0deg');
    });
  });
}

/* ---------- ripple ---------- */
if (!reduzirMovimento) {
  document.querySelectorAll<HTMLElement>('.botao').forEach((botao) => {
    botao.addEventListener('click', (evento) => {
      const caixa = botao.getBoundingClientRect();
      const tamanho = Math.max(caixa.width, caixa.height) * 1.25;
      const onda = document.createElement('span');
      onda.className = 'ripple';
      onda.style.width = `${tamanho}px`;
      onda.style.height = `${tamanho}px`;
      onda.style.left = `${evento.clientX - caixa.left - tamanho / 2}px`;
      onda.style.top = `${evento.clientY - caixa.top - tamanho / 2}px`;
      botao.appendChild(onda);
      onda.addEventListener('animationend', () => onda.remove());
    });
  });
}

/* ---------- parallax do hero ---------- */
const paralaxe = document.querySelector<HTMLElement>('[data-parallax]');
if (paralaxe && podeAnimar && window.matchMedia('(min-width: 940px)').matches) {
  let quadro = 0;
  const mover = () => {
    quadro = 0;
    const deslocamento = Math.min(window.scrollY, 800) * 0.05;
    paralaxe.style.transform = `translate3d(0, ${deslocamento}px, 0)`;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!quadro) quadro = requestAnimationFrame(mover);
    },
    { passive: true },
  );
}

/* ---------- contador da nota ---------- */
const contador = document.querySelector<HTMLElement>('[data-contador]');
if (contador) {
  const alvo = Number(contador.dataset.contador ?? '0');
  const formatar = (valor: number) =>
    valor.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  if (!reduzirMovimento && 'IntersectionObserver' in window) {
    const iniciar = () => {
      const duracao = 1100;
      const inicio = performance.now();
      const passo = (agora: number) => {
        const t = Math.min(1, (agora - inicio) / duracao);
        const suave = 1 - Math.pow(1 - t, 3);
        contador.textContent = formatar(alvo * suave);
        if (t < 1) requestAnimationFrame(passo);
        else contador.textContent = formatar(alvo);
      };
      contador.textContent = formatar(0);
      requestAnimationFrame(passo);
    };

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          iniciar();
          observador.disconnect();
        });
      },
      { threshold: 0.4 },
    );
    observador.observe(contador);
  }
}

/* ---------- mapa sob demanda ---------- */
const mapa = document.querySelector<HTMLElement>('[data-mapa]');
const botaoMapa = mapa?.querySelector<HTMLButtonElement>('[data-mapa-btn]');

if (mapa && botaoMapa) {
  botaoMapa.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = botaoMapa.dataset.src ?? '';
    iframe.title = 'Mapa do Google com a localização da Loja Patrile';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.setAttribute('allowfullscreen', '');
    mapa.replaceChildren(iframe);
  });
}
