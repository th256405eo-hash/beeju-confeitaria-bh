/* =========================================================
   Beeju Confeitaria (@padocadobiju) — Interatividade ES6+
========================================================= */

const WHATSAPP_NUMBER = '5531990748969';

const MENU_ITEMS = [
  {
    id: 'bolo-vulcao',
    name: 'Bolo Vulcão Artesanal',
    category: 'bolos',
    categoryLabel: 'Bolos & Tortas',
    badge: 'Mais Pedido',
    serving: 'Serve 10 a 12 fatias',
    desc: 'Massa fofinha de chocolate ou cenoura com cascata generosa de brigadeiro cremoso feito no ponto certo.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'torta-chocolatuda',
    name: 'Torta Chocolatuda',
    category: 'bolos',
    categoryLabel: 'Bolos & Tortas',
    badge: 'Especial da Casa',
    serving: 'Serve 14 a 16 fatias',
    desc: 'Camadas úmidas de cacau 50%, recheio intenso de brigadeiro meio amargo e acabamento em ganache aveludada.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'bolo-de-pote',
    name: 'Bolo de Pote Gourmet',
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    badge: 'Pronta-Entrega',
    serving: 'Unidade 250 ml',
    desc: 'Camadas bem recheadas de massa molhadinha e cremes artesanais (Ninho com morango, brigadeiro ou prestígio).',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'cheesecake-frutas',
    name: 'Cheesecake de Frutas Vermelhas',
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    badge: 'Clássico',
    serving: 'Fatia ou Torta Inteira',
    desc: 'Base crocante de biscoito amanteigado, creme leve de cream cheese e calda artesanal de frutas vermelhas.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'brigadeiros-gourmet',
    name: 'Brigadeiros Gourmet',
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    badge: 'Caixa ou Cento',
    serving: 'Caixas com 12, 25 ou 100 un.',
    desc: 'Enrolados à mão com chocolate nobre nos sabores belga, Ninho com Nutella, casadinho, churros e pistache.',
    image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'bolo-caseiro',
    name: 'Bolo Caseiro da Casa',
    category: 'padoca',
    categoryLabel: 'Quitandas & Padoca',
    badge: 'Cheirinho de Forno',
    serving: 'Forma tradicional',
    desc: 'Receita afetiva de padoca para o café da tarde: fubá cremoso, milho, laranja ou formigueiro com cobertura.',
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'torta-banoffee',
    name: 'Torta Banoffee',
    category: 'bolos',
    categoryLabel: 'Bolos & Tortas',
    badge: 'Queridinha BH',
    serving: 'Serve 10 a 12 fatias',
    desc: 'Massa amanteigada, doce de leite artesanal, bananas frescas selecionadas e chantilly leve com toque de canela.',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'combo-festa',
    name: 'Combo Festa & Eventos',
    category: 'padoca',
    categoryLabel: 'Quitandas & Padoca',
    badge: 'Sob Medida',
    serving: 'Personalizado p/ eventos',
    desc: 'Kit completo com bolo festivo decorado, docinhos gourmet e quitandas fresquinhas para aniversários e coffee breaks.',
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=800&q=85',
  },
];

const GALLERY_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1400&q=85',
    caption: 'Bolos Festivos — Acabamento delicado com frutas frescas',
  },
  {
    src: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1400&q=85',
    caption: 'Chocolatudos — Ganache aveludada de chocolate nobre',
  },
  {
    src: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1400&q=85',
    caption: 'Doces Finos — Brigadeiros gourmet enrolados à mão',
  },
  {
    src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=85',
    caption: 'Sabores de Padoca — Quitandas quentinhas para o café mineiro',
  },
  {
    src: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1400&q=85',
    caption: 'Sobremesas — Cheesecake cremoso com geleia artesanal',
  },
  {
    src: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1400&q=85',
    caption: 'Sob Encomenda — Cada detalhe pensado para a sua mesa',
  },
];

// Estado da aplicação
const state = {
  activeFilter: 'todos',
  bag: [],
  currentSlide: 0,
  lightboxIndex: 0,
};

// =========================================================
// Inicialização
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initPreloader();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initMenu();
  initBagDrawer();
  initTestimonialsCarousel();
  initLightbox();
  initFooterYear();
});

function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

// =========================================================
// 1. Preloader Suave
// =========================================================
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const hidePreloader = () => {
    preloader.classList.add('fade-out');
    preloader.setAttribute('aria-hidden', 'true');
  };

  window.addEventListener('load', () => {
    setTimeout(hidePreloader, 450);
  });

  // Fallback de segurança caso algum recurso demore
  setTimeout(hidePreloader, 2200);
}

// =========================================================
// 2. Navbar Inteligente & Voltar ao Topo
// =========================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', y > 50);
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', y > 480);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// =========================================================
// 3. Menu Mobile Hambúrguer
// =========================================================
function initMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  const toggleMenu = (forceClose = false) => {
    const isOpen = forceClose ? false : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  };

  hamburger.addEventListener('click', () => toggleMenu());

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(true));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      toggleMenu(true);
    }
  });
}

// =========================================================
// 4. Scroll Reveal (Intersection Observer API)
// =========================================================
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

// =========================================================
// 5. Catálogo Interativo + Filtros
// =========================================================
function initMenu() {
  const filterButtons = document.querySelectorAll('.filter-btn');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      state.activeFilter = filter;

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      renderMenu();
    });
  });

  renderMenu();
}

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const filtered =
    state.activeFilter === 'todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === state.activeFilter);

  grid.innerHTML = filtered
    .map((item, idx) => {
      const inBag = state.bag.find((b) => b.id === item.id);
      const btnLabel = inBag
        ? `Na sacola (${inBag.qty}) • +1`
        : '+ Adicionar à encomenda';

      return `
        <article class="product-card" style="animation-delay: ${idx * 60}ms">
          <div class="product-media">
            <img src="${item.image}" alt="${item.name} - Beeju Confeitaria" loading="lazy" />
            <span class="product-badge">${item.badge}</span>
          </div>
          <div class="product-body">
            <span class="product-category">${item.categoryLabel}</span>
            <h3 class="product-title">${item.name}</h3>
            <p class="product-desc">${item.desc}</p>
            <div class="product-footer">
              <div class="product-tag-info">
                <span>${item.serving}</span>
                <strong>Sob consulta</strong>
              </div>
              <button
                type="button"
                class="btn-add-order ${inBag ? 'added' : ''}"
                data-add-id="${item.id}"
              >
                <i data-lucide="${inBag ? 'check' : 'plus'}" aria-hidden="true"></i>
                <span>${btnLabel}</span>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-add-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToBag(btn.dataset.addId);
    });
  });

  initIcons();
}

// =========================================================
// 6. Sacola Flutuante (Drawer Lateral) & Envio WhatsApp
// =========================================================
function initBagDrawer() {
  const openTriggers = [
    document.getElementById('openBagNav'),
    document.getElementById('openBagFromPrompt'),
    document.getElementById('floatingBagBtn'),
  ];
  const closeBtn = document.getElementById('closeBagBtn');
  const backdrop = document.getElementById('bagBackdrop');
  const clearBtn = document.getElementById('clearBagBtn');
  const sendBtn = document.getElementById('sendWhatsAppOrder');
  const dateInput = document.getElementById('orderDate');

  // Definir data mínima como hoje
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  openTriggers.forEach((btn) => {
    if (btn) btn.addEventListener('click', () => setBagOpen(true));
  });

  if (closeBtn) closeBtn.addEventListener('click', () => setBagOpen(false));
  if (backdrop) backdrop.addEventListener('click', () => setBagOpen(false));

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.bag = [];
      updateBagUI();
      renderMenu();
      showToast('Sacola limpa com sucesso.');
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', sendOrderToWhatsApp);
  }

  document.addEventListener('keydown', (e) => {
    const drawer = document.getElementById('bagDrawer');
    if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
      setBagOpen(false);
    }
  });

  updateBagUI();
}

function setBagOpen(open) {
  const drawer = document.getElementById('bagDrawer');
  const backdrop = document.getElementById('bagBackdrop');
  if (!drawer || !backdrop) return;

  drawer.classList.toggle('open', open);
  backdrop.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  backdrop.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('no-scroll', open);
}

function addToBag(productId) {
  const product = MENU_ITEMS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.bag.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ ...product, qty: 1 });
  }

  updateBagUI();
  renderMenu();
  showToast(`"${product.name}" adicionado à sua encomenda!`);
}

function changeItemQty(productId, delta) {
  const idx = state.bag.findIndex((item) => item.id === productId);
  if (idx === -1) return;

  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) {
    state.bag.splice(idx, 1);
  }

  updateBagUI();
  renderMenu();
}

function updateBagUI() {
  const bagItemsContainer = document.getElementById('bagItems');
  const navBagCount = document.getElementById('navBagCount');
  const floatingBagBtn = document.getElementById('floatingBagBtn');
  const floatingBagCount = document.getElementById('floatingBagCount');
  const bagTotalItems = document.getElementById('bagTotalItems');
  const sendBtn = document.getElementById('sendWhatsAppOrder');
  const promptBar = document.getElementById('menuBagPrompt');
  const promptText = document.getElementById('promptSummaryText');

  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);

  if (navBagCount) navBagCount.textContent = String(totalQty);
  if (floatingBagCount) floatingBagCount.textContent = String(totalQty);
  if (bagTotalItems) bagTotalItems.textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'itens'}`;

  if (floatingBagBtn) {
    floatingBagBtn.classList.toggle('hidden', totalQty === 0);
  }

  if (promptBar && promptText) {
    promptBar.classList.toggle('hidden', totalQty === 0);
    promptText.textContent = `Você selecionou ${totalQty} ${totalQty === 1 ? 'item' : 'itens'} para sua encomenda na Beeju Confeitaria.`;
  }

  if (sendBtn) {
    sendBtn.disabled = totalQty === 0;
  }

  if (!bagItemsContainer) return;

  if (state.bag.length === 0) {
    bagItemsContainer.innerHTML = `
      <div class="bag-empty">
        <div class="bag-empty-icon">
          <i data-lucide="shopping-bag" aria-hidden="true"></i>
        </div>
        <h4>Sua sacola está vazia</h4>
        <p>Adicione bolos, sobremesas ou quitandas do cardápio para montar sua encomenda.</p>
      </div>
    `;
    initIcons();
    return;
  }

  bagItemsContainer.innerHTML = state.bag
    .map(
      (item) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="bag-item-info">
          <h4>${item.name}</h4>
          <span>${item.serving}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Diminuir quantidade de ${item.name}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Aumentar quantidade de ${item.name}">+</button>
        </div>
      </div>
    `
    )
    .join('');

  bagItemsContainer.querySelectorAll('.qty-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      changeItemQty(btn.dataset.qtyId, Number(btn.dataset.delta));
    });
  });

  initIcons();
}

function sendOrderToWhatsApp() {
  if (state.bag.length === 0) return;

  const dateVal = document.getElementById('orderDate')?.value || '';
  const notesVal = document.getElementById('orderNotes')?.value.trim() || '';

  const formattedDate = dateVal
    ? dateVal.split('-').reverse().join('/')
    : 'A combinar';

  const lines = [
    'Olá, *Beeju Confeitaria* (@padocadobiju)! 🍰',
    'Gostaria de solicitar um orçamento / fazer a seguinte encomenda:',
    '',
    '*Itens selecionados:*',
    ...state.bag.map((item) => `• ${item.qty}x ${item.name} (${item.serving})`),
    '',
    `📅 *Data desejada:* ${formattedDate}`,
  ];

  if (notesVal) {
    lines.push(`📝 *Observações:* ${notesVal}`);
  }

  lines.push('', 'Aguardo a confirmação de valores e disponibilidade. Obrigado(a)!');

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// =========================================================
// 7. Carrossel de Depoimentos
// =========================================================
function initTestimonialsCarousel() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const dotsContainer = document.getElementById('testimonialDots');
  if (!track || !dotsContainer) return;

  const slides = Array.from(track.children);
  const total = slides.length;
  let autoplayId = null;

  dotsContainer.innerHTML = slides
    .map(
      (_, i) =>
        `<button type="button" class="carousel-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" role="tab" aria-label="Ver depoimento ${i + 1}" aria-selected="${i === 0}"></button>`
    )
    .join('');

  const dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));

  const goToSlide = (index) => {
    state.currentSlide = (index + total) % total;
    track.style.transform = `translateX(-${state.currentSlide * 100}%)`;
    dots.forEach((dot, i) => {
      const active = i === state.currentSlide;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  };

  const resetAutoplay = () => {
    if (autoplayId) clearInterval(autoplayId);
    autoplayId = setInterval(() => goToSlide(state.currentSlide + 1), 6000);
  };

  prevBtn?.addEventListener('click', () => {
    goToSlide(state.currentSlide - 1);
    resetAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    goToSlide(state.currentSlide + 1);
    resetAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.slide));
      resetAutoplay();
    });
  });

  // Suporte a swipe em telas touch
  let touchStartX = 0;
  track.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  track.addEventListener(
    'touchend',
    (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 45) {
        goToSlide(state.currentSlide + (diff > 0 ? 1 : -1));
        resetAutoplay();
      }
    },
    { passive: true }
  );

  resetAutoplay();
}

// =========================================================
// 8. Lightbox Modal da Galeria
// =========================================================
function initLightbox() {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const items = document.querySelectorAll('#galleryGrid .bento-item');

  if (!modal || !img || !caption) return;

  const updateLightbox = (index) => {
    state.lightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const current = GALLERY_ITEMS[state.lightboxIndex];
    img.src = current.src;
    img.alt = current.caption;
    caption.textContent = current.caption;
  };

  const openLightbox = (index) => {
    updateLightbox(index);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const closeLightbox = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  items.forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.dataset.index || 0));
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => updateLightbox(state.lightboxIndex - 1));
  nextBtn?.addEventListener('click', () => updateLightbox(state.lightboxIndex + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') updateLightbox(state.lightboxIndex - 1);
    if (e.key === 'ArrowRight') updateLightbox(state.lightboxIndex + 1);
  });
}

// =========================================================
// Utilitários (Toast & Ano)
// =========================================================
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function initFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
