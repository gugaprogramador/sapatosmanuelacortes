const CONFIG = {
  nomeLoja: "Manuela Côrtes",
  whatsapp: "5521977155966",
  numeracoes: [34, 35, 36, 37, 38, 39, 40],

  // Quando salvar a logo da loja na pasta img/, troque abaixo para "img/logo.png"
  logo: "https://placehold.co/160x160/241c18/d9c3a3?text=MC",
  fotoFundoHero: "img/fundo-hero.jpg",

  pix: {
    chave: "+5521970202051",
    nomeRecebedor: "MANUELA CORTES",
    cidade: "RIO DE JANEIRO"
  }
};

const PRODUTOS = [
  {
    id: 1,
    nome: "Sandália Salto Bloco Nude",
    categoria: "Sandálias",
    preco: 149.90,
    numeracoes: [35, 36, 37, 38],
    imagem: "img/sandalia.jpg",
    alt: "Sandália feminina de salto bloco na cor nude"
  },
  {
    id: 2,
    nome: "Tênis Casual Branco",
    categoria: "Tênis",
    preco: 189.90,
    numeracoes: [34, 35, 37, 38, 39],
    imagem: "img/tenis.jpg",
    alt: "Tênis casual feminino branco com solado reto"
  },
  {
    id: 3,
    nome: "Sapatilha Bico Fino Preta",
    categoria: "Sapatilhas",
    preco: 119.90,
    numeracoes: [34, 36, 37, 40],
    imagem: "img/sapatilha.jpg",
    alt: "Sapatilha feminina de bico fino na cor preta"
  },
  {
    id: 4,
    nome: "Rasteira Tiras Douradas",
    categoria: "Sandálias",
    preco: 89.90,
    numeracoes: [35, 36, 38, 39],
    imagem: "img/rasteira.jpg",
    alt: "Sandália rasteira feminina com tiras douradas"
  },
  {
    id: 5,
    nome: "Mocassim Tratorado Preto",
    categoria: "Mocassins",
    preco: 199.90,
    numeracoes: [34, 35, 36, 37, 38],
    imagem: "img/mocassim.jpg",
    alt: "Mocassim feminino preto com solado tratorado"
  },
  {
    id: 6,
    nome: "Scarpin Clássico Verniz",
    categoria: "Scarpins",
    preco: 169.90,
    numeracoes: [35, 36, 37, 38, 39],
    imagem: "img/scarpin.jpg",
    alt: "Scarpin feminino clássico em verniz com salto fino"
  }
];

let filtroTamanho = "Todos";
let filtroCategoria = "Todos";
const tamanhoSelecionadoPorCard = {};

const els = {
  siteHeader: document.getElementById("site-header"),
  brandName: document.getElementById("brand-name"),
  heroSection: document.getElementById("hero-section"),
  heroBg: document.getElementById("hero-bg"),
  storeLogos: document.querySelectorAll(".js-store-logo"),
  navWhatsapp: document.getElementById("nav-whatsapp"),
  heroWhatsapp: document.getElementById("hero-whatsapp"),
  ctaWhatsapp: document.getElementById("cta-whatsapp"),
  sizeFilters: document.getElementById("size-filters"),
  categoryFilters: document.getElementById("category-filters"),
  resultsCount: document.getElementById("results-count"),
  clearFiltersBtn: document.getElementById("btn-clear-filters"),
  productGrid: document.getElementById("product-grid"),
  emptyState: document.getElementById("empty-state"),
  resetEmptyBtn: document.getElementById("btn-reset-empty"),
  currentYear: document.getElementById("current-year"),
  pixModal: document.getElementById("pix-modal"),
  pixModalClose: document.getElementById("pix-modal-close"),
  pixProductSummary: document.getElementById("pix-product-summary"),
  pixCopyInput: document.getElementById("pix-copy-input"),
  btnCopyPix: document.getElementById("btn-copy-pix"),
  pixCopyFeedback: document.getElementById("pix-copy-feedback"),
  btnPixWhatsapp: document.getElementById("btn-pix-whatsapp")
};

// --- Animação lenta de entrada na rolagem ---
const prefereMovimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const scrollObserver = "IntersectionObserver" in window && !prefereMovimentoReduzido
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
          setTimeout(() => {
            entry.target.style.setProperty("--delay", "0ms");
          }, 1500);
        }
      });
    }, { threshold: 0.12 })
  : null;

function observarElementos(elementos) {
  elementos.forEach((el) => {
    if (scrollObserver) {
      scrollObserver.observe(el);
    } else {
      el.classList.add("is-visible");
    }
  });
}

// --- Efeito Parallax na foto do Hero ---
let parallaxAgendado = false;

function atualizarParallaxHero() {
  parallaxAgendado = false;
  if (!els.heroSection || !els.heroBg || prefereMovimentoReduzido) return;

  const alturaHero = els.heroSection.offsetHeight;
  const scrollAtual = window.scrollY;

  if (scrollAtual <= alturaHero + 120) {
    const deslocamento = Math.min(scrollAtual * 0.32, alturaHero * 0.18);
    els.heroBg.style.transform = `translate3d(0, ${deslocamento}px, 0)`;
  }
}

// --- Rolagem suave com velocidade lenta controlada (1200ms) ---
function rolarSuavementePara(destino, duracao = 1200) {
  const offsetHeader = els.siteHeader ? els.siteHeader.offsetHeight + 12 : 0;
  const posicaoFinal = destino.id === "topo"
    ? 0
    : Math.max(0, destino.getBoundingClientRect().top + window.scrollY - offsetHeader);

  if (prefereMovimentoReduzido) {
    window.scrollTo(0, posicaoFinal);
    return;
  }

  const posicaoInicial = window.scrollY;
  const distancia = posicaoFinal - posicaoInicial;
  let inicio = null;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function passo(tempoAtual) {
    if (inicio === null) inicio = tempoAtual;
    const progresso = Math.min((tempoAtual - inicio) / duracao, 1);

    window.scrollTo({
      top: posicaoInicial + distancia * easeInOutCubic(progresso),
      behavior: "instant"
    });

    if (progresso < 1) {
      requestAnimationFrame(passo);
    }
  }

  requestAnimationFrame(passo);
}

// --- Utilitários ---
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function gerarLinkWhatsApp(mensagem) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

// --- Gerador de PIX Copia e Cola (EMVCo / Banco Central) ---
function normalizarTextoPix(texto, maxLen) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .trim()
    .toUpperCase()
    .slice(0, maxLen);
}

function campoTLV(id, valor) {
  const tamanho = String(valor.length).padStart(2, "0");
  return `${id}${tamanho}${valor}`;
}

function calcularCRC16(payload) {
  let crc = 0xFFFF;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xFFFF;
      } else {
        crc = (crc << 1) & 0xFFFF;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function gerarPixCopiaECola(valor) {
  const gui = campoTLV("00", "br.gov.bcb.pix");
  const chave = campoTLV("01", CONFIG.pix.chave.trim());
  const merchantAccount = campoTLV("26", gui + chave);

  const nome = normalizarTextoPix(CONFIG.pix.nomeRecebedor, 25);
  const cidade = normalizarTextoPix(CONFIG.pix.cidade, 15);
  const valorFormatado = Number(valor).toFixed(2);
  const txid = campoTLV("05", "***");

  const payloadSemCRC =
    campoTLV("00", "01") +
    merchantAccount +
    campoTLV("52", "0000") +
    campoTLV("53", "986") +
    campoTLV("54", valorFormatado) +
    campoTLV("58", "BR") +
    campoTLV("59", nome) +
    campoTLV("60", cidade) +
    campoTLV("62", txid) +
    "6304";

  return payloadSemCRC + calcularCRC16(payloadSemCRC);
}

// --- Controle do Modal PIX ---
function abrirModalPix(produto, tamanho) {
  if (!els.pixModal) return;

  els.pixProductSummary.textContent = `${produto.nome} • Tam. ${tamanho} • ${formatarPreco(produto.preco)}`;
  els.pixCopyInput.value = gerarPixCopiaECola(produto.preco);
  els.pixCopyFeedback.textContent = "";
  els.btnCopyPix.textContent = "Copiar código";

  const msgComprovante = `Olá! Acabei de fazer o PIX do modelo *${produto.nome}* (Numeração: *${tamanho}* | Valor: ${formatarPreco(produto.preco)}). Segue o comprovante!`;
  els.btnPixWhatsapp.href = gerarLinkWhatsApp(msgComprovante);

  els.pixModal.hidden = false;
  document.body.style.overflow = "hidden";
  els.btnCopyPix.focus();
}

function fecharModalPix() {
  if (!els.pixModal || els.pixModal.hidden) return;
  els.pixModal.hidden = true;
  document.body.style.overflow = "";
}

async function copiarCodigoPix() {
  const codigo = els.pixCopyInput.value;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(codigo);
    } else {
      els.pixCopyInput.focus();
      els.pixCopyInput.select();
      document.execCommand("copy");
    }
    els.btnCopyPix.textContent = "Copiado!";
    els.pixCopyFeedback.textContent = "Código PIX copiado. Cole no app do seu banco.";
  } catch {
    els.pixCopyInput.focus();
    els.pixCopyInput.select();
    els.pixCopyFeedback.textContent = "Selecione e copie o código manualmente acima.";
  }

  setTimeout(() => {
    els.btnCopyPix.textContent = "Copiar código";
  }, 2500);
}

// --- Filtros e Catálogo ---
function limparFiltros() {
  filtroTamanho = "Todos";
  filtroCategoria = "Todos";
  renderizarFiltros();
  renderizarProdutos();
}

function renderizarFiltros() {
  const tamanhos = ["Todos", ...CONFIG.numeracoes];
  els.sizeFilters.innerHTML = "";

  tamanhos.forEach((tam) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill ${filtroTamanho === tam ? "active" : ""}`;
    btn.textContent = tam;
    btn.setAttribute("aria-pressed", String(filtroTamanho === tam));
    btn.addEventListener("click", () => {
      filtroTamanho = tam;
      renderizarFiltros();
      renderizarProdutos();
    });
    els.sizeFilters.appendChild(btn);
  });

  const categorias = ["Todos", ...new Set(PRODUTOS.map((p) => p.categoria))];
  els.categoryFilters.innerHTML = "";

  categorias.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill ${filtroCategoria === cat ? "active" : ""}`;
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", String(filtroCategoria === cat));
    btn.addEventListener("click", () => {
      filtroCategoria = cat;
      renderizarFiltros();
      renderizarProdutos();
    });
    els.categoryFilters.appendChild(btn);
  });

  const temFiltroAtivo = filtroTamanho !== "Todos" || filtroCategoria !== "Todos";
  els.clearFiltersBtn.hidden = !temFiltroAtivo;
}

function renderizarProdutos() {
  const filtrados = PRODUTOS.filter((produto) => {
    const bateTamanho = filtroTamanho === "Todos" || produto.numeracoes.includes(filtroTamanho);
    const bateCategoria = filtroCategoria === "Todos" || produto.categoria === filtroCategoria;
    return bateTamanho && bateCategoria;
  });

  els.resultsCount.textContent = `${filtrados.length} ${filtrados.length === 1 ? "modelo encontrado" : "modelos encontrados"}`;
  els.productGrid.innerHTML = "";
  els.emptyState.hidden = filtrados.length > 0;

  const novosCards = [];

  filtrados.forEach((produto, index) => {
    if (filtroTamanho !== "Todos" && produto.numeracoes.includes(filtroTamanho)) {
      tamanhoSelecionadoPorCard[produto.id] = filtroTamanho;
    } else if (!tamanhoSelecionadoPorCard[produto.id]) {
      tamanhoSelecionadoPorCard[produto.id] = produto.numeracoes[0];
    }

    const tamanhoAtual = tamanhoSelecionadoPorCard[produto.id];

    const card = document.createElement("article");
    card.className = "card reveal";
    card.style.setProperty("--delay", `${(index % 3) * 150}ms`);

    card.innerHTML = `
      <div class="card-media">
        <img class="card-img" src="${produto.imagem}" alt="${produto.alt}" loading="lazy">
      </div>
      <div class="card-body">
        <span class="card-category">${produto.categoria}</span>
        <h3 class="card-title">${produto.nome}</h3>
        <p class="card-price">${formatarPreco(produto.preco)}</p>
        <span class="card-sizes-label">Selecione a numeração:</span>
        <div class="card-sizes" role="group" aria-label="Numerações de ${produto.nome}"></div>
        <div class="card-actions">
          <button type="button" class="btn-pix">Comprar no PIX</button>
          <button type="button" class="btn-whatsapp">Pedir no WhatsApp</button>
        </div>
      </div>
    `;

    const sizesContainer = card.querySelector(".card-sizes");
    produto.numeracoes.forEach((num) => {
      const sizeBtn = document.createElement("button");
      sizeBtn.type = "button";
      sizeBtn.className = `size-option ${num === tamanhoAtual ? "selected" : ""}`;
      sizeBtn.textContent = num;
      sizeBtn.setAttribute("aria-pressed", String(num === tamanhoAtual));

      sizeBtn.addEventListener("click", () => {
        tamanhoSelecionadoPorCard[produto.id] = num;
        sizesContainer.querySelectorAll(".size-option").forEach((b) => {
          const ativo = Number(b.textContent) === num;
          b.classList.toggle("selected", ativo);
          b.setAttribute("aria-pressed", String(ativo));
        });
      });

      sizesContainer.appendChild(sizeBtn);
    });

    const pixBtn = card.querySelector(".btn-pix");
    pixBtn.addEventListener("click", () => {
      const numEscolhido = tamanhoSelecionadoPorCard[produto.id];
      abrirModalPix(produto, numEscolhido);
    });

    const waBtn = card.querySelector(".btn-whatsapp");
    waBtn.addEventListener("click", () => {
      const numEscolhido = tamanhoSelecionadoPorCard[produto.id];
      const msg = `Olá! Vi no catálogo digital da ${CONFIG.nomeLoja} e tenho interesse no modelo: *${produto.nome}* (Numeração: *${numEscolhido}* | Valor: ${formatarPreco(produto.preco)}). Ainda está disponível?`;
      window.open(gerarLinkWhatsApp(msg), "_blank", "noopener,noreferrer");
    });

    els.productGrid.appendChild(card);
    novosCards.push(card);
  });

  observarElementos(novosCards);
}

// --- Eventos globais ---
window.addEventListener("scroll", () => {
  els.siteHeader.classList.toggle("scrolled", window.scrollY > 12);

  if (!parallaxAgendado) {
    parallaxAgendado = true;
    requestAnimationFrame(atualizarParallaxHero);
  }
}, { passive: true });

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const alvoId = link.getAttribute("href");
    if (!alvoId || alvoId === "#") return;

    const destino = document.querySelector(alvoId);
    if (!destino) return;

    e.preventDefault();
    rolarSuavementePara(destino, 1200);
  });
});

if (els.pixModalClose) {
  els.pixModalClose.addEventListener("click", fecharModalPix);
}

if (els.pixModal) {
  els.pixModal.addEventListener("click", (e) => {
    if (e.target === els.pixModal) fecharModalPix();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharModalPix();
});

if (els.btnCopyPix) {
  els.btnCopyPix.addEventListener("click", copiarCodigoPix);
}

// --- Inicialização ---
els.brandName.textContent = CONFIG.nomeLoja;
els.storeLogos.forEach((img) => {
  img.src = CONFIG.logo;
});

if (els.heroBg && CONFIG.fotoFundoHero) {
  els.heroBg.style.backgroundImage = `url("${CONFIG.fotoFundoHero}")`;
}

const linkGeralWa = gerarLinkWhatsApp(`Olá! Vim pelo catálogo digital da ${CONFIG.nomeLoja} e gostaria de tirar uma dúvida.`);
els.navWhatsapp.href = linkGeralWa;
els.heroWhatsapp.href = linkGeralWa;
els.ctaWhatsapp.href = gerarLinkWhatsApp(`Olá! Estava vendo o catálogo digital da ${CONFIG.nomeLoja} e queria ajuda para escolher um modelo.`);
els.currentYear.textContent = new Date().getFullYear();

els.clearFiltersBtn.addEventListener("click", limparFiltros);
els.resetEmptyBtn.addEventListener("click", limparFiltros);

observarElementos(document.querySelectorAll(".reveal"));
renderizarFiltros();
renderizarProdutos();