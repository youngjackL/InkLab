/* ============================================================
   TIMM INK LAB — SHOP JAVASCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Cart state ────────────────────────────────────────────
  let cart = JSON.parse(localStorage.getItem('timmCart') || '[]');

  function saveCart() {
    localStorage.setItem('timmCart', JSON.stringify(cart));
  }

  function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.classList.toggle('visible', count > 0);
    });
  }

  function showToast(message) {
    let toast = document.querySelector('.cart-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'cart-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  function addToCart(id, name, price) {
    const existing = cart.find(i => i.id === id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ id, name, price, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`✦ Added: ${name}`);
  }

  // Init cart count on load
  updateCartUI();

  // ── Product data ──────────────────────────────────────────
  const products = [
    {
      id: 'p1',
      name: 'Custom Tattoo Design Consultation',
      category: 'services',
      price: 2500,
      emoji: '✏️',
      desc: '60-minute one-on-one session with a lead artist to develop your custom tattoo concept.',
      badge: null,
      featured: false
    },
    {
      id: 'p2',
      name: 'Timm Ink Lab Gift Card',
      category: 'giftcards',
      price: 5000,
      emoji: '🎁',
      desc: 'Give the gift of exceptional ink. Valid for any service or product in-studio.',
      badge: 'new',
      featured: false
    },
    {
      id: 'p3',
      name: 'Premium Aftercare Kit',
      category: 'aftercare',
      price: 1800,
      priceOld: 2200,
      emoji: '🧴',
      desc: 'Everything you need to heal beautifully: foam cleanser, healing balm, moisturiser, and aftercare guide.',
      badge: 'sale',
      featured: false
    },
    {
      id: 'p4',
      name: 'Timm Black Tee — Classic Logo',
      category: 'merch',
      price: 1500,
      emoji: '👕',
      desc: 'Heavy-weight 100% cotton tee. Embossed gold Timm Ink Lab logo on chest. Available S–3XL.',
      badge: 'hot',
      featured: false
    },
    {
      id: 'p5',
      name: 'Tattoo Flash Art Print — A3',
      category: 'art',
      price: 2200,
      emoji: '🖼️',
      desc: 'Museum-quality giclée print on 300gsm cotton rag paper. Original flash designs from our resident artists.',
      badge: 'new',
      featured: false
    },
    {
      id: 'p6',
      name: 'Ink Lab Enamel Pin Set',
      category: 'merch',
      price: 950,
      emoji: '📌',
      desc: 'Set of 3 hard enamel pins. Black & gold colourway. Machine, dagger, and rose motifs.',
      badge: null,
      featured: false
    },
    {
      id: 'p7',
      name: 'Healing Tattoo Foam Soap 150ml',
      category: 'aftercare',
      price: 650,
      emoji: '🫧',
      desc: 'Gentle, fragrance-free foam cleanser formulated for fresh tattoo aftercare. pH-balanced.',
      badge: null,
      featured: false
    },
    {
      id: 'p8',
      name: 'Tattoo Balm — Organic 60ml',
      category: 'aftercare',
      price: 850,
      emoji: '🌿',
      desc: 'Organic shea, vitamin E, and calendula balm. Accelerates healing, enhances colour vibrancy.',
      badge: null,
      featured: false
    },
    {
      id: 'p9',
      name: 'Timm Snapback Cap — Gold Edition',
      category: 'merch',
      price: 2000,
      emoji: '🧢',
      desc: 'All-black structured snapback. Embroidered gold logo. Adjustable fit.',
      badge: null,
      featured: false
    },
    {
      id: 'p10',
      name: 'Sticker Pack — 10pcs Assorted',
      category: 'art',
      price: 500,
      emoji: '✦',
      desc: 'Waterproof vinyl stickers. Assorted tattoo flash designs. Great for laptops, phones, cases.',
      badge: 'hot',
      featured: false
    },
    {
      id: 'p11',
      name: 'Signed Sketchbook — Artist Edition',
      category: 'art',
      price: 3500,
      priceOld: 4500,
      emoji: '📓',
      desc: 'Signed limited-edition sketchbook from our lead artist. 100 pages of original concept art.',
      badge: 'sale',
      featured: false
    },
    {
      id: 'p12',
      name: 'Touch-Up Session Voucher',
      category: 'services',
      price: 1500,
      emoji: '🎨',
      desc: 'Pre-paid touch-up session voucher. Redeemable within 12 months of original tattoo date.',
      badge: null,
      featured: false
    },
  ];

  // ── Render products ───────────────────────────────────────
  const grid = document.getElementById('productsGrid');
  let activeFilter = 'all';
  let filteredProducts = [...products];

  function badgeHTML(badge) {
    if (!badge) return '';
    const labels = { new: 'New', hot: 'Hot', sale: 'Sale' };
    return `<span class="product-badge badge-${badge}">${labels[badge]}</span>`;
  }

  function renderProducts(list) {
    if (!grid) return;
    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--gold-dim);font-family:var(--font-heading);letter-spacing:0.2em;">No products found in this category.</div>`;
      return;
    }
    grid.innerHTML = list.map(p => `
      <div class="product-card fade-up" data-category="${p.category}" data-id="${p.id}">
        ${badgeHTML(p.badge)}
        <div class="product-image">
          <span>${p.emoji}</span>
          <button class="btn btn-gold product-quick-add" onclick="event.stopPropagation(); window.timmAddToCart('${p.id}','${p.name}',${p.price})">
            Add to Cart
          </button>
        </div>
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <p class="product-desc">${p.desc}</p>
          <div class="product-footer">
            <div class="product-price">
              ${p.priceOld ? `<span class="product-price-old">KES ${p.priceOld.toLocaleString()}</span>` : ''}
              KES ${p.price.toLocaleString()}
            </div>
            <button class="add-to-cart" onclick="window.timmAddToCart('${p.id}','${p.name}',${p.price})">
              + Cart
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Re-run fade-up for new items
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), idx * 60);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      grid.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    } else {
      grid.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
    }
  }

  // Expose addToCart globally
  window.timmAddToCart = addToCart;

  // ── Filter tabs ───────────────────────────────────────────
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.filter;

      filteredProducts = activeFilter === 'all'
        ? [...products]
        : products.filter(p => p.category === activeFilter);

      const sortEl = document.getElementById('sortSelect');
      if (sortEl) applySort(sortEl.value, filteredProducts);
      else renderProducts(filteredProducts);
    });
  });

  // ── Sort ──────────────────────────────────────────────────
  function applySort(value, list) {
    let sorted = [...list];
    switch (value) {
      case 'price-asc':  sorted.sort((a,b) => a.price - b.price); break;
      case 'price-desc': sorted.sort((a,b) => b.price - a.price); break;
      case 'name':       sorted.sort((a,b) => a.name.localeCompare(b.name)); break;
      default: break; // featured/default
    }
    renderProducts(sorted);
  }

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      applySort(sortSelect.value, filteredProducts);
    });
  }

  // ── Initial render ────────────────────────────────────────
  renderProducts(products);

  // ── Cart page (if exists) ─────────────────────────────────
  updateCartUI();

});
