/* ============================================================
   TOPX DIGITAL X SOLUTION - COMPLETE ENGINE v4
   All Features: Cursor, Particles, Categories, Admin Panel,
   Secret Key System, WhatsApp, Carousel, CV/Portfolio pages,
   Product navbar (All/New/Popular/Most Used/Categories),
   Responsive images, Unlimited items
   ============================================================ */

'use strict';

// ============================================================
// 1. CUSTOM MAGNETIC NEON CURSOR
// ============================================================
(function initMagneticCursor() {
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (isTouch) return;
  const cursor = document.getElementById('cursor-main');
  const trail = document.getElementById('cursor-trail');
  if (!cursor) return;
  let mx = 0, my = 0, tx = 0, ty = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
  function animate() { tx += (mx - tx) * 0.12; ty += (my - ty) * 0.12; if (trail) { trail.style.left = tx + 'px'; trail.style.top = ty + 'px'; } requestAnimationFrame(animate); }
  animate();
  document.querySelectorAll('a, button, .service-card, .product-card, .support-card, .skill-tag, .stat-card, .user-rating-card, .item-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
  });
})();

// ============================================================
// 2. PARTICLE NETWORK
// ============================================================
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [], mouse = { x: null, y: null, radius: 180 }, animId;

  function resize() {
    const p = canvas.parentElement;
    canvas.width = p.offsetWidth;
    canvas.height = p.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  canvas.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  canvas.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.3;
      this.sx = (Math.random() - 0.5) * 0.5;
      this.sy = (Math.random() - 0.5) * 0.5;
      this.op = Math.random() * 0.5 + 0.15;
      this.pulse = Math.random() * Math.PI * 2;
      this.ps = 0.02 + Math.random() * 0.02;
    }
    update() {
      this.x += this.sx;
      this.y += this.sy;
      this.pulse += this.ps;
      if (this.x < 0 || this.x > canvas.width) this.sx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.sy *= -1;
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x, dy = mouse.y - this.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const f = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist || 0) * f * 2;
          this.y -= (dy / dist || 0) * f * 2;
        }
      }
    }
    draw() {
      const po = this.op + Math.sin(this.pulse) * 0.12;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,240,255,${po})`;
      ctx.fill();
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(0,240,255,0.2)';
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function init() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 10000), 100);
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function connect() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,240,255,${(1 - dist / 160) * 0.3})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connect();
    animId = requestAnimationFrame(animate);
  }

  init();
  animate();

  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { cancelAnimationFrame(animId); resize(); init(); animate(); }, 300);
  });
})();

// ============================================================
// 3. NAVIGATION
// ============================================================
(function initNav() {
  const navbar = document.querySelector('.navbar');
  const mt = document.querySelector('.mobile-toggle');
  const nl = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('.section');

  window.addEventListener('scroll', () => navbar?.classList.toggle('scrolled', window.scrollY > 50));

  mt?.addEventListener('click', () => { mt.classList.toggle('open'); nl?.classList.toggle('open'); });
  links.forEach(l => l.addEventListener('click', () => { mt?.classList.remove('open'); nl?.classList.remove('open'); }));

  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 250) cur = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
  });
})();

// ============================================================
// 4. SOCIAL DOCK
// ============================================================
(function initDock() {
  const t = document.querySelector('.social-dock-toggle');
  const i = document.querySelector('.social-dock-items');
  if (!t || !i) return;
  t.addEventListener('click', () => i.classList.toggle('open'));
  document.addEventListener('click', e => { if (!e.target.closest('.social-dock')) i.classList.remove('open'); });
})();

// ============================================================
// 5. PRICING TOGGLE
// ============================================================
(function initPricing() {
  const tr = document.querySelector('.pricing-toggle .toggle-track');
  const ml = document.querySelector('.pricing-toggle .monthly');
  const yl = document.querySelector('.pricing-toggle .yearly');
  const pr = document.querySelectorAll('.service-card .price');
  if (!tr) return;
  const m = { 'basic-web': { m: '$49', y: '$490' }, 'premium-web': { m: '$149', y: '$1,490' }, 'enterprise-web': { m: '$399', y: '$3,990' }, 'basic-mobile': { m: '$59', y: '$590' }, 'premium-mobile': { m: '$179', y: '$1,790' }, 'enterprise-mobile': { m: '$449', y: '$4,490' } };
  tr.addEventListener('click', () => {
    const y = tr.classList.toggle('active');
    if (ml) ml.style.color = y ? 'var(--text-muted)' : 'var(--text-primary)';
    if (yl) yl.style.color = y ? 'var(--text-primary)' : 'var(--text-muted)';
    pr.forEach(e => {
      const id = e.closest('.service-card')?.dataset.priceId;
      if (id && m[id]) { const v = y ? m[id].y : m[id].m; e.innerHTML = `${v} <span>/${y ? 'year' : 'month'}</span>`; }
    });
  });
})();

// ============================================================
// 6. 3D TILT
// ============================================================
(function initTilt() {
  document.querySelectorAll('.service-card, .product-card, .support-card, .stat-card, .user-rating-card, .item-card').forEach(c => {
    c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); c.style.transform = `perspective(1000px) rotateX(${((e.clientY - r.top - r.height / 2) / 20).toFixed(1)}deg) rotateY(${((r.width / 2 - e.clientX + r.left) / 20).toFixed(1)}deg) translateY(-6px)`; });
    c.addEventListener('mouseleave', () => { c.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'; });
  });
})();

// ============================================================
// 7. SKILL BARS
// ============================================================
(function initSkillBars() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.width || '0%'; obs.unobserve(e.target); } });
  }, { threshold: 0.2 });
  document.querySelectorAll('.skill-bar-fill').forEach(b => obs.observe(b));
})();

// ============================================================
// 8. PRODUCT CAROUSEL
// ============================================================
(function initCarousel() {
  const tr = document.querySelector('.carousel-track');
  const pb = document.querySelector('.carousel-btn.prev');
  const nb = document.querySelector('.carousel-btn.next');
  if (!tr) return;
  let ci = 0, drag = false, sx = 0;

  function gw() {
    const c = tr.querySelector('.carousel-card');
    return c ? c.offsetWidth + 24 : 364;
  }
  function up() { tr.style.transform = `translateX(-${ci * gw()}px)`; }

  pb?.addEventListener('click', () => { const t = tr.querySelectorAll('.carousel-card').length; ci = ci > 0 ? ci - 1 : t - 1; up(); });
  nb?.addEventListener('click', () => {
    const t = tr.querySelectorAll('.carousel-card').length;
    const v = Math.floor(tr.parentElement.offsetWidth / gw());
    ci = ci < t - v ? ci + 1 : 0;
    up();
  });

  tr.addEventListener('mousedown', e => { drag = true; sx = e.pageX - tr.offsetLeft; tr.classList.add('dragging'); });
  document.addEventListener('mouseup', () => { if (drag) { drag = false; tr.classList.remove('dragging'); } });
  document.addEventListener('mousemove', e => {
    if (!drag) return;
    e.preventDefault();
    const w = (e.pageX - tr.offsetLeft - sx) * 0.5;
    const cw = gw();
    if (Math.abs(w) > cw * 0.3) {
      const t = tr.querySelectorAll('.carousel-card').length;
      const ni = Math.max(0, Math.min(t - 1, ci + (w > 0 ? -1 : 1)));
      if (ni !== ci) { ci = ni; up(); }
      drag = false;
      tr.classList.remove('dragging');
    }
  });

  let tsx = 0, tsy = 0, swiping = false;
  tr.addEventListener('touchstart', e => { tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; swiping = true; }, { passive: true });
  tr.addEventListener('touchmove', e => {
    if (!swiping) return;
    const dx = e.touches[0].clientX - tsx, dy = e.touches[0].clientY - tsy;
    if (Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); tr.style.transition = 'none'; tr.style.transform = `translateX(${dx - ci * gw()}px)`; }
  }, { passive: false });
  tr.addEventListener('touchend', e => {
    if (!swiping) return;
    swiping = false;
    tr.style.transition = '';
    const dx = e.changedTouches[0].clientX - tsx;
    if (Math.abs(dx) > gw() * 0.2) { const t = tr.querySelectorAll('.carousel-card').length; ci = dx < 0 ? Math.min(ci + 1, t - 1) : Math.max(ci - 1, 0); }
    up();
  }, { passive: true });
})();

// ============================================================
// 9. CATEGORY & ITEM ENGINE (localStorage) - V4
// ============================================================
const CategoryEngine = (function() {
  const SK_SERVICES = 'topx_service_categories';
  const SK_PRODUCTS = 'topx_product_categories';

  const defaultServices = {
    'Web Development': [
      { name: 'Basic Website Setup', desc: '5-page responsive site with contact form', price: 49, image: '', visible: true, isNew: false, isPopular: false },
      { name: 'E-Commerce Store', desc: 'Full online store with payment gateway', price: 399, image: '', visible: true, isNew: false, isPopular: false },
      { name: 'Custom Web App', desc: 'Tailored web application with database', price: 299, image: '', visible: true, isNew: false, isPopular: false }
    ],
    'Mobile App': [
      { name: 'React Native App', desc: 'Cross-platform mobile application', price: 299, image: '', visible: true, isNew: false, isPopular: false },
      { name: 'Flutter App', desc: 'High-performance Flutter application', price: 349, image: '', visible: true, isNew: false, isPopular: false }
    ],
    'API Backend': [
      { name: 'REST API System', desc: 'Scalable Node.js/Express API', price: 249, image: '', visible: true, isNew: false, isPopular: false },
      { name: 'GraphQL API', desc: 'Modern GraphQL API with Apollo', price: 349, image: '', visible: true, isNew: false, isPopular: false }
    ]
  };

  const defaultProducts = {
    'Web Development': [
      { name: 'Premium Business Website', desc: 'Full responsive business website with CMS, SEO, and 5 pages', price: 149, image: '', visible: true, isNew: false, isPopular: true },
      { name: 'E-Commerce Platform Pro', desc: 'Complete online store with Stripe/PayPal', price: 399, image: '', visible: true, isNew: false, isPopular: true },
      { name: 'Custom Admin Dashboard', desc: 'Real-time analytics dashboard', price: 199, image: '', visible: true, isNew: true, isPopular: false }
    ],
    'Mobile App': [
      { name: 'React Native Mobile App', desc: 'Cross-platform iOS/Android app', price: 299, image: '', visible: true, isNew: false, isPopular: false },
      { name: 'Flutter Mobile Application', desc: 'Beautiful Flutter app with 60fps', price: 349, image: '', visible: true, isNew: true, isPopular: false }
    ],
    'UI/UX Design': [
      { name: 'UI/UX Design Package', desc: 'Figma design with prototypes', price: 89, image: '', visible: true, isNew: false, isPopular: false }
    ],
    'API Backend': [
      { name: 'REST API Backend System', desc: 'Node.js/Express with JWT', price: 249, image: '', visible: true, isNew: false, isPopular: false }
    ],
    'Consulting': [
      { name: 'Tech Consultation', desc: '1-hour expert consultation session', price: 99, image: '', visible: true, isNew: false, isPopular: false }
    ]
  };

  function getCategories(storageKey, defaults) {
    try {
      const d = localStorage.getItem(storageKey);
      if (d) return JSON.parse(d);
      localStorage.setItem(storageKey, JSON.stringify(defaults));
      return defaults;
    } catch (e) { return defaults; }
  }

  function saveCategories(storageKey, data) {
    localStorage.setItem(storageKey, JSON.stringify(data));
  }

  function addCategory(storageKey, data, categoryName) {
    if (!data[categoryName]) {
      data[categoryName] = [];
      saveCategories(storageKey, data);
    }
    return data;
  }

  function removeCategory(storageKey, data, categoryName) {
    if (data[categoryName]) {
      delete data[categoryName];
      saveCategories(storageKey, data);
    }
    return data;
  }

  function renameCategory(storageKey, data, oldName, newName) {
    if (data[oldName] && !data[newName]) {
      data[newName] = data[oldName];
      delete data[oldName];
      saveCategories(storageKey, data);
    }
    return data;
  }

  function addItem(storageKey, data, category, item) {
    if (!data[category]) data[category] = [];
    item.id = 'i_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    if (item.visible === undefined) item.visible = true;
    if (item.isNew === undefined) item.isNew = true;  // Newly added items auto-mark as New
    if (item.isPopular === undefined) item.isPopular = false;
    data[category].push(item);
    saveCategories(storageKey, data);
    return data;
  }

  function removeItem(storageKey, data, category, itemId) {
    if (data[category]) {
      data[category] = data[category].filter(i => i.id !== itemId);
      saveCategories(storageKey, data);
    }
    return data;
  }

  function editItem(storageKey, data, category, itemId, updates) {
    if (data[category]) {
      const idx = data[category].findIndex(i => i.id === itemId);
      if (idx !== -1) {
        data[category][idx] = { ...data[category][idx], ...updates };
        saveCategories(storageKey, data);
      }
    }
    return data;
  }

  function toggleItemVisibility(storageKey, data, category, itemId) {
    if (data[category]) {
      const idx = data[category].findIndex(i => i.id === itemId);
      if (idx !== -1) {
        data[category][idx].visible = !data[category][idx].visible;
        saveCategories(storageKey, data);
      }
    }
    return data;
  }

  function toggleItemFlag(storageKey, data, category, itemId, flag) {
    if (data[category]) {
      const idx = data[category].findIndex(i => i.id === itemId);
      if (idx !== -1) {
        data[category][idx][flag] = !data[category][idx][flag];
        saveCategories(storageKey, data);
      }
    }
    return data;
  }

  function migrateData(data) {
    Object.keys(data).forEach(cat => {
      (data[cat] || []).forEach(item => {
        if (item.visible === undefined) item.visible = true;
        if (item.isNew === undefined) item.isNew = false;
        if (item.isPopular === undefined) item.isPopular = false;
      });
    });
    return data;
  }

  function getServicesWrapped() {
    const data = getCategories(SK_SERVICES, defaultServices);
    return migrateData(data);
  }

  function getProductsWrapped() {
    const data = getCategories(SK_PRODUCTS, defaultProducts);
    return migrateData(data);
  }

  return {
    getServices: () => getServicesWrapped(),
    getProducts: () => getProductsWrapped(),
    saveServices: (d) => saveCategories(SK_SERVICES, d),
    saveProducts: (d) => saveCategories(SK_PRODUCTS, d),
    addCategoryServices: (name) => { const d = getServicesWrapped(); addCategory(SK_SERVICES, d, name); return d; },
    addCategoryProducts: (name) => { const d = getProductsWrapped(); addCategory(SK_PRODUCTS, d, name); return d; },
    removeCategoryServices: (name) => { const d = getServicesWrapped(); removeCategory(SK_SERVICES, d, name); return d; },
    removeCategoryProducts: (name) => { const d = getProductsWrapped(); removeCategory(SK_PRODUCTS, d, name); return d; },
    renameCategoryServices: (o, n) => { const d = getServicesWrapped(); renameCategory(SK_SERVICES, d, o, n); return d; },
    renameCategoryProducts: (o, n) => { const d = getProductsWrapped(); renameCategory(SK_PRODUCTS, d, o, n); return d; },
    addServiceItem: (cat, item) => { const d = getServicesWrapped(); addItem(SK_SERVICES, d, cat, item); return d; },
    addProductItem: (cat, item) => { const d = getProductsWrapped(); addItem(SK_PRODUCTS, d, cat, item); return d; },
    removeServiceItem: (cat, id) => { const d = getServicesWrapped(); removeItem(SK_SERVICES, d, cat, id); return d; },
    removeProductItem: (cat, id) => { const d = getProductsWrapped(); removeItem(SK_PRODUCTS, d, cat, id); return d; },
    editServiceItem: (cat, id, up) => { const d = getServicesWrapped(); editItem(SK_SERVICES, d, cat, id, up); return d; },
    editProductItem: (cat, id, up) => { const d = getProductsWrapped(); editItem(SK_PRODUCTS, d, cat, id, up); return d; },
    toggleServiceVisibility: (cat, id) => { const d = getServicesWrapped(); toggleItemVisibility(SK_SERVICES, d, cat, id); return d; },
    toggleProductVisibility: (cat, id) => { const d = getProductsWrapped(); toggleItemVisibility(SK_PRODUCTS, d, cat, id); return d; },
    toggleServiceNew: (cat, id) => { const d = getServicesWrapped(); toggleItemFlag(SK_SERVICES, d, cat, id, 'isNew'); return d; },
    toggleProductNew: (cat, id) => { const d = getProductsWrapped(); toggleItemFlag(SK_PRODUCTS, d, cat, id, 'isNew'); return d; },
    toggleServicePopular: (cat, id) => { const d = getServicesWrapped(); toggleItemFlag(SK_SERVICES, d, cat, id, 'isPopular'); return d; },
    toggleProductPopular: (cat, id) => { const d = getProductsWrapped(); toggleItemFlag(SK_PRODUCTS, d, cat, id, 'isPopular'); return d; }
  };
})();

// ============================================================
// 10. RENDER FUNCTIONS
// ============================================================

function renderServices(adminMode) {
  const container = document.getElementById('services-categories');
  if (!container) return;
  const data = CategoryEngine.getServices();
  const cats = Object.keys(data);

  if (cats.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:40px;">No service categories yet. Add some via Admin Panel (Ctrl+Shift+A)</p>';
    return;
  }

  let html = '';
  cats.forEach((cat, idx) => {
    const items = (data[cat] || []).filter(item => adminMode ? true : item.visible !== false);
    html += `
      <div class="category-card" data-category="${cat}">
        <div class="category-header">
          <h3><i class="fas fa-folder" style="color:var(--cyan)"></i> ${cat} <span style="font-size:0.8rem;color:var(--text-muted);font-weight:400;">(${items.length} items)</span></h3>
          <span class="toggle-icon ${idx === 0 ? 'open' : ''}"><i class="fas fa-chevron-down"></i></span>
        </div>
        <div class="category-content ${idx === 0 ? 'open' : ''}">
          <div class="items-grid">
            ${items.length === 0 ? '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;">No items in this category.</p>' : items.map(item => {
              const badges = [];
              if (item.visible === false) badges.push('<span class="badge badge-hidden">🔴 Hidden</span>');
              if (item.isNew) badges.push('<span class="badge badge-new">🆕 New</span>');
              if (item.isPopular) badges.push('<span class="badge badge-popular">⭐ Popular</span>');
              return `
              <div class="item-card" data-cat="${cat}" data-id="${item.id}">
                <button class="edit-cat-btn" data-cat="${cat}" data-id="${item.id}" title="Edit">✎</button>
                <button class="del-cat-btn" data-cat="${cat}" data-id="${item.id}" title="Delete">✕</button>
                <div class="item-img-wrap">
                  ${item.image ? `<img src="${item.image}" alt="${item.name}" class="item-img" onerror="this.style.display='none';this.parentElement.querySelector('.item-img-placeholder').style.display='flex'"><div class="item-img-placeholder" style="display:none;">⚡</div>` : `<div class="item-img-placeholder">⚡</div>`}
                </div>
                <span class="item-category-badge">${cat}</span>
                <div class="item-badges">${badges.join(' ')}</div>
                <h4>${item.name}</h4>
                <p class="item-desc">${item.desc || item.description || ''}</p>
                <div class="item-price">$${item.price}</div>
                <button class="order-small" data-name="${item.name.replace(/"/g, '"')}" data-price="${item.price}" data-image="${item.image || ''}">📱 Order</button>
              </div>
            `;}).join('')}
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;

  container.querySelectorAll('.category-header').forEach(h => {
    h.addEventListener('click', () => {
      const content = h.parentElement.querySelector('.category-content');
      const icon = h.querySelector('.toggle-icon');
      content?.classList.toggle('open');
      icon?.classList.toggle('open');
    });
  });

  attachCategoryItemEvents();
}

function renderProducts(adminMode, activeNavFilter) {
  const container = document.getElementById('products-categories');
  const grid = document.getElementById('products-grid');
  
  if (container) {
    const data = CategoryEngine.getProducts();
    const cats = Object.keys(data);

    if (cats.length === 0) {
      container.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:40px;">No product categories yet. Add some via Admin Panel (Ctrl+Shift+A)</p>';
    } else {
      let html = '';
      cats.forEach((cat, idx) => {
        let items = (data[cat] || []).filter(item => adminMode ? true : item.visible !== false);
        
        // Apply nav filter if set
        if (activeNavFilter === 'new') items = items.filter(i => i.isNew);
        else if (activeNavFilter === 'popular') items = items.filter(i => i.isPopular);
        // 'all' or category name handled by the navbar

        if (items.length === 0 && activeNavFilter) return; // skip empty filtered categories

        html += `
          <div class="category-card" data-category="${cat}">
            <div class="category-header">
              <h3><i class="fas fa-folder" style="color:var(--cyan)"></i> ${cat} <span style="font-size:0.8rem;color:var(--text-muted);font-weight:400;">(${items.length} items)</span></h3>
              <span class="toggle-icon ${idx === 0 ? 'open' : ''}"><i class="fas fa-chevron-down"></i></span>
            </div>
            <div class="category-content ${idx === 0 ? 'open' : ''}">
              <div class="items-grid">
                ${items.length === 0 ? '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;">No items in this category.</p>' : items.map(item => {
                  const badges = [];
                  if (item.visible === false) badges.push('<span class="badge badge-hidden">🔴 Hidden</span>');
                  if (item.isNew) badges.push('<span class="badge badge-new">🆕 New</span>');
                  if (item.isPopular) badges.push('<span class="badge badge-popular">⭐ Popular</span>');
                  return `
                  <div class="item-card" data-cat="${cat}" data-id="${item.id}">
                    <button class="edit-cat-btn" data-cat="${cat}" data-id="${item.id}" title="Edit">✎</button>
                    <button class="del-cat-btn" data-cat="${cat}" data-id="${item.id}" title="Delete">✕</button>
                    <div class="item-img-wrap">
                      ${item.image ? `<img src="${item.image}" alt="${item.name}" class="item-img" onerror="this.style.display='none';this.parentElement.querySelector('.item-img-placeholder').style.display='flex'"><div class="item-img-placeholder" style="display:none;">📦</div>` : `<div class="item-img-placeholder">📦</div>`}
                    </div>
                    <span class="item-category-badge">${cat}</span>
                    <div class="item-badges">${badges.join(' ')}</div>
                    <h4>${item.name}</h4>
                    <p class="item-desc">${item.desc || item.description || ''}</p>
                    <div class="item-price">$${item.price}</div>
                    <button class="order-small" data-name="${item.name.replace(/"/g, '"')}" data-price="${item.price}" data-image="${item.image || ''}">📱 Order on WhatsApp</button>
                  </div>
                `;}).join('')}
              </div>
            </div>
          </div>
        `;
      });
      container.innerHTML = html;

      container.querySelectorAll('.category-header').forEach(h => {
        h.addEventListener('click', () => {
          const content = h.parentElement.querySelector('.category-content');
          const icon = h.querySelector('.toggle-icon');
          content?.classList.toggle('open');
          icon?.classList.toggle('open');
        });
      });
    }
  }

  // Also render grid view for products
  if (grid) {
    const data = CategoryEngine.getProducts();
    const allItems = [];
    const now = Date.now();
    Object.keys(data).forEach(cat => {
      (data[cat] || []).forEach(item => {
        if (adminMode || item.visible !== false) {
          allItems.push({ ...item, category: cat });
        }
      });
    });

    // Apply nav filter
    let filtered = allItems;
    if (activeNavFilter === 'new') filtered = filtered.filter(i => i.isNew);
    else if (activeNavFilter === 'popular') filtered = filtered.filter(i => i.isPopular);
    else if (activeNavFilter && activeNavFilter !== 'all') filtered = filtered.filter(i => i.category === activeNavFilter);

    if (filtered.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted);"><div style="font-size:3rem;margin-bottom:16px;">📦</div>No products found in this category.</div>';
    } else {
      grid.innerHTML = filtered.map(item => {
        const badges = [];
        if (item.isNew) badges.push('<span class="badge badge-new">🆕 New</span>');
        if (item.isPopular) badges.push('<span class="badge badge-popular">⭐ Popular</span>');
        return `
        <div class="product-card" data-id="${item.id}">
          <button class="delete-btn" data-id="${item.id}" title="Delete">✕</button>
          <div class="product-img-wrap">
            ${item.image ? `<img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.querySelector('.product-img-placeholder').style.display='flex'"><div class="product-img-placeholder" style="display:none;">📦</div>` : `<div class="product-img-placeholder">📦</div>`}
            ${badges.map(b => b).join('')}
          </div>
          <div class="product-body">
            <span class="product-category">${item.category}</span>
            <h3>${item.name}</h3>
            <p class="product-desc">${item.desc || item.description || ''}</p>
            <div class="product-price">$${item.price}</div>
            <button class="order-btn" data-name="${item.name.replace(/"/g, '"')}" data-price="${item.price}" data-image="${item.image || ''}">📱 Order on WhatsApp</button>
          </div>
        </div>
      `;}).join('');

      attachProductGridEvents();
    }
  }

  attachCategoryItemEvents();
}

// ============================================================
// 10A. PRODUCTS NAVBAR BUILDER
// ============================================================
let currentNavFilter = 'all';

function buildProductsNavbar() {
  const navContainer = document.getElementById('products-navbar');
  if (!navContainer) return;
  
  const data = CategoryEngine.getProducts();
  const cats = Object.keys(data);
  
  // Count items for badges
  let allCount = 0, newCount = 0, popularCount = 0;
  const catCounts = {};
  Object.keys(data).forEach(cat => {
    (data[cat] || []).forEach(item => {
      if (item.visible === false) return;
      allCount++;
      catCounts[cat] = (catCounts[cat] || 0) + 1;
      if (item.isNew) newCount++;
      if (item.isPopular) popularCount++;
    });
  });

  let html = `<button class="nav-filter-btn ${currentNavFilter === 'all' ? 'active' : ''}" data-filter="all">🔥 All <span class="nav-count">${allCount}</span></button>`;
  html += `<button class="nav-filter-btn ${currentNavFilter === 'new' ? 'active' : ''}" data-filter="new">🆕 New <span class="nav-count">${newCount}</span></button>`;
  html += `<button class="nav-filter-btn ${currentNavFilter === 'popular' ? 'active' : ''}" data-filter="popular">⭐ Popular <span class="nav-count">${popularCount}</span></button>`;
  
  cats.forEach(c => {
    const count = catCounts[c] || 0;
    if (count > 0) {
      html += `<button class="nav-filter-btn ${currentNavFilter === c ? 'active' : ''}" data-filter="${c}">📁 ${c} <span class="nav-count">${count}</span></button>`;
    }
  });

  navContainer.innerHTML = html;

  navContainer.querySelectorAll('.nav-filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      navContainer.querySelectorAll('.nav-filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentNavFilter = this.dataset.filter;
      const isAdmin = document.body.classList.contains('admin-active');
      renderProducts(isAdmin, currentNavFilter);
      updateProductSearch();
    });
  });
}

function attachProductGridEvents() {
  document.querySelectorAll('.products-grid .delete-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      if (confirm('Delete this product?')) {
        const data = CategoryEngine.getProducts();
        for (const cat of Object.keys(data)) {
          const idx = (data[cat] || []).findIndex(i => i.id === this.dataset.id);
          if (idx !== -1) {
            CategoryEngine.removeProductItem(cat, this.dataset.id);
            reRenderAll('products');
            break;
          }
        }
      }
    });
  });

  document.querySelectorAll('.products-grid .order-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      orderOnWhatsApp(this.dataset.name, this.dataset.price, this.dataset.image);
    });
  });
}

function reRenderAll(type) {
  const isAdmin = document.body.classList.contains('admin-active');
  if (type === 'services' || type === 'all') {
    renderServices(isAdmin);
  }
  if (type === 'products' || type === 'all') {
    renderProducts(isAdmin, currentNavFilter);
    renderCarouselProducts();
    buildProductsNavbar();
    if (typeof updateProductSearch === 'function') {
      updateProductSearch();
    }
  }
  if (isAdmin) {
    if (typeof window.renderAdminItemsList === 'function') window.renderAdminItemsList();
    if (typeof window.updateAdminCategorySelects === 'function') window.updateAdminCategorySelects();
  }
}

// ============================================================
// 10B. CAROUSEL PRODUCTS RENDER
// ============================================================
function renderCarouselProducts() {
  const track = document.querySelector('.carousel-track');
  if (!track) return;
  const data = CategoryEngine.getProducts();
  const allItems = [];
  Object.keys(data).forEach(cat => {
    (data[cat] || []).forEach(item => {
      if (item.visible !== false) {
        allItems.push({ ...item, category: cat });
      }
    });
  });

  const items = allItems.slice(0, 8);
  if (items.length === 0) {
    track.innerHTML = '<div class="carousel-card" style="min-width:100%;text-align:center;padding:60px;color:var(--text-muted);"><div style="font-size:3rem;margin-bottom:16px;">📦</div>No products to showcase</div>';
    return;
  }

  track.innerHTML = items.map(p => {
    const badges = [];
    if (p.isNew) badges.push('<span class="badge badge-new">🆕 New</span>');
    if (p.isPopular) badges.push('<span class="badge badge-popular">⭐ Popular</span>');
    return `
    <div class="carousel-card">
      <div class="product-card" style="height:100%;">
        <div class="product-img-wrap">
          ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.querySelector('.product-img-placeholder').style.display='flex'"><div class="product-img-placeholder" style="display:none;">📦</div>` : `<div class="product-img-placeholder">📦</div>`}
          ${badges.map(b => b).join('')}
        </div>
        <div class="product-body">
          <span class="product-category">${p.category}</span>
          <h3>${p.name}</h3>
          <p class="product-desc">${p.desc || p.description || ''}</p>
          <div class="product-price">$${p.price}</div>
          <button class="order-btn" data-name="${p.name.replace(/"/g, '"')}" data-price="${p.price}" data-image="${p.image || ''}">📱 Order on WhatsApp</button>
        </div>
      </div>
    </div>
  `;}).join('');

  document.querySelectorAll('.carousel-track .order-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      orderOnWhatsApp(this.dataset.name, this.dataset.price, this.dataset.image);
    });
  });

  setTimeout(() => { if (track) track.style.transform = 'translateX(0)'; }, 100);
}

// ============================================================
// 11. PRODUCT SEARCH & FILTER SYSTEM
// ============================================================
let activeFilter = 'all';
let searchTerm = '';

function buildFilters() {
  const filterContainer = document.getElementById('search-category-filters');
  if (!filterContainer) return;
  const data = CategoryEngine.getProducts();
  const cats = Object.keys(data);
  let html = `<button class="filter-btn active" data-cat="all" style="padding:6px 16px;border-radius:20px;border:1px solid var(--border-color);background:rgba(0,240,255,0.08);color:var(--cyan);font-size:0.8rem;font-weight:500;transition:var(--transition);cursor:pointer;">All</button>`;
  cats.forEach(c => {
    html += `<button class="filter-btn" data-cat="${c}" style="padding:6px 16px;border-radius:20px;border:1px solid var(--border-color);background:transparent;color:var(--text-secondary);font-size:0.8rem;transition:var(--transition);cursor:pointer;">${c}</button>`;
  });
  filterContainer.innerHTML = html;

  filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      filterContainer.querySelectorAll('.filter-btn').forEach(b => {
        b.style.background = 'transparent';
        b.style.color = 'var(--text-secondary)';
        b.style.borderColor = 'var(--border-color)';
      });
      this.style.background = 'rgba(0,240,255,0.08)';
      this.style.color = 'var(--cyan)';
      this.style.borderColor = 'var(--cyan)';
      activeFilter = this.dataset.cat;
      applyFilter();
    });
  });
}

function applyFilter() {
  const grid = document.getElementById('products-grid');
  const countEl = document.getElementById('product-count');
  if (!grid) return;
  const data = CategoryEngine.getProducts();
  const allItems = [];
  Object.keys(data).forEach(cat => {
    (data[cat] || []).forEach(item => {
      if (item.visible !== false) {
        // Also apply nav filter
        if (currentNavFilter === 'new' && !item.isNew) return;
        if (currentNavFilter === 'popular' && !item.isPopular) return;
        if (currentNavFilter !== 'all' && currentNavFilter !== 'new' && currentNavFilter !== 'popular' && item.category !== currentNavFilter) return;
        allItems.push({ ...item, category: cat });
      }
    });
  });

  let filtered = allItems;

  if (activeFilter !== 'all') {
    filtered = filtered.filter(item => item.category === activeFilter);
  }

  if (searchTerm.trim()) {
    const term = searchTerm.trim().toLowerCase();
    filtered = filtered.filter(item => {
      return item.name.toLowerCase().includes(term) ||
             (item.desc || item.description || '').toLowerCase().includes(term) ||
             item.category.toLowerCase().includes(term);
    });
  }

  if (countEl) countEl.textContent = `(${filtered.length} of ${allItems.length} products)`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted);">
      <div style="font-size:3rem;margin-bottom:16px;">🔍</div>
      No products match your search.<br>
      <span style="font-size:0.85rem;">Try different keywords or clear filters.</span>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const badges = [];
    if (item.isNew) badges.push('<span class="badge badge-new">🆕 New</span>');
    if (item.isPopular) badges.push('<span class="badge badge-popular">⭐ Popular</span>');
    return `
    <div class="product-card" data-id="${item.id}">
      <button class="delete-btn" data-id="${item.id}" title="Delete">✕</button>
      <div class="product-img-wrap">
        ${item.image ? `<img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.querySelector('.product-img-placeholder').style.display='flex'"><div class="product-img-placeholder" style="display:none;">📦</div>` : `<div class="product-img-placeholder">📦</div>`}
        ${badges.map(b => b).join('')}
      </div>
      <div class="product-body">
        <span class="product-category">${item.category}</span>
        <h3>${item.name}</h3>
        <p class="product-desc">${item.desc || item.description || ''}</p>
        <div class="product-price">$${item.price}</div>
        <button class="order-btn" data-name="${item.name.replace(/"/g, '"')}" data-price="${item.price}" data-image="${item.image || ''}">📱 Order on WhatsApp</button>
      </div>
    </div>
  `;}).join('');

  attachProductGridEvents();
}

function updateProductSearch() {
  buildFilters();
  applyFilter();
}

function initProductSearch() {
  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      searchTerm = this.value;
      applyFilter();
    });
  }
  buildFilters();
  applyFilter();
}

// ============================================================
// 12. ATTACH CATEGORY ITEM EVENTS
// ============================================================
function attachCategoryItemEvents() {
  document.querySelectorAll('.del-cat-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      if (!confirm('Delete this item?')) return;
      const cat = this.dataset.cat;
      const id = this.dataset.id;
      const inServices = this.closest('#services-categories');
      if (inServices) {
        CategoryEngine.removeServiceItem(cat, id);
        reRenderAll('services');
      } else {
        CategoryEngine.removeProductItem(cat, id);
        reRenderAll('products');
      }
    });
  });

  document.querySelectorAll('.edit-cat-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const cat = this.dataset.cat;
      const id = this.dataset.id;
      const card = this.closest('.item-card');
      const name = card?.querySelector('h4')?.textContent || '';
      const desc = card?.querySelector('.item-desc')?.textContent || '';
      const priceText = card?.querySelector('.item-price')?.textContent || '$0';
      const price = parseFloat(priceText.replace('$', '')) || 0;
      const img = card?.querySelector('.item-img')?.src || '';

      const newName = prompt('Edit item name:', name);
      if (newName === null) return;
      const newDesc = prompt('Edit description:', desc);
      if (newDesc === null) return;
      const newPrice = parseFloat(prompt('Edit price ($):', price.toString()));
      if (isNaN(newPrice)) return;
      const newImg = prompt('Edit image URL:', img) || '';

      const inServices = this.closest('#services-categories');
      const updates = { name: newName, desc: newDesc, price: newPrice, image: newImg };
      if (inServices) {
        CategoryEngine.editServiceItem(cat, id, updates);
        reRenderAll('services');
      } else {
        CategoryEngine.editProductItem(cat, id, updates);
        reRenderAll('products');
      }
    });
  });

  document.querySelectorAll('.item-card .order-small').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      orderOnWhatsApp(this.dataset.name, this.dataset.price, this.dataset.image);
    });
  });
}

// ============================================================
// 13. WHATSAPP ORDER SYSTEM
// ============================================================
function orderOnWhatsApp(name, price, image) {
  const phone = '923299172098';
  const msg = `Hello TopX! I want to purchase a digital product from TopX Digital X Solution.\n----------------------------------------\n📦 Product Name: ${name}\n💰 Price: $${price}\n🖼️ Product Reference: ${image || 'https://topxdigital.com'}\n----------------------------------------\nPlease provide the payment details to proceed.`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ============================================================
// 14. ADMIN PANEL WITH TABS - V4
// ============================================================
(function initAdminPanel() {
  const toggleBtn = document.getElementById('admin-toggle-btn');
  const panel = document.querySelector('.admin-panel');
  const overlay = document.querySelector('.admin-overlay');
  const closeBtn = document.querySelector('.admin-close');
  const tabs = document.querySelectorAll('.admin-tab');
  const sections = document.querySelectorAll('.admin-section');

  let isOpen = false;

  const secretModal = document.getElementById('secret-modal');
  const secretInput = document.getElementById('secret-key-input');
  const secretSubmit = document.getElementById('secret-submit');
  const secretCancel = document.getElementById('secret-cancel');
  const secretOverlay = document.querySelector('.secret-modal-overlay');
  const correctKey = '1234';
  const whatsAppKey = 'rong4x2x7x';

  function openSecretModal() {
    if (secretModal) {
      secretModal.classList.add('open');
      if (secretInput) { secretInput.value = ''; secretInput.focus(); }
    }
  }

  function closeSecretModal() {
    if (secretModal) secretModal.classList.remove('open');
  }

  function handleKeySubmit() {
    const val = secretInput?.value?.trim() || '';
    if (val === correctKey || val === whatsAppKey) {
      closeSecretModal();
      openAdminDirect();
    } else {
      const inputField = document.getElementById('secret-key-input');
      if (inputField) {
        inputField.style.borderColor = '#ff4444';
        inputField.style.boxShadow = '0 0 20px rgba(255,0,0,0.3)';
        inputField.value = '';
        inputField.placeholder = '❌ ACCESS DENIED - Wrong Key!';
        setTimeout(() => {
          inputField.style.borderColor = 'var(--border-color)';
          inputField.style.boxShadow = 'none';
          inputField.placeholder = 'Enter secret key...';
        }, 2000);
      }
      if (secretSubmit) {
        secretSubmit.style.background = 'linear-gradient(135deg, #ff4444, #cc0000)';
        secretSubmit.innerHTML = '<i class="fas fa-times-circle"></i> ACCESS DENIED';
        setTimeout(() => {
          secretSubmit.style.background = 'linear-gradient(135deg,var(--cyan),var(--ultraviolet))';
          secretSubmit.innerHTML = '<i class="fas fa-unlock"></i> Submit';
        }, 1500);
      }
    }
  }

  secretSubmit?.addEventListener('click', handleKeySubmit);
  secretInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleKeySubmit(); });
  secretCancel?.addEventListener('click', closeSecretModal);
  secretOverlay?.addEventListener('click', closeSecretModal);

  function openAdminDirect() {
    isOpen = true;
    panel?.classList.add('open');
    overlay?.classList.add('open');
    document.body.classList.add('admin-active');
    const isAdmin = true;
    renderServices(isAdmin);
    renderProducts(isAdmin, currentNavFilter);
    renderCarouselProducts();
    buildProductsNavbar();
    updateProductSearch();
    updateAdminCategorySelects();
  }

  function closeAdmin() {
    isOpen = false;
    panel?.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.classList.remove('admin-active');
    renderServices(false);
    renderProducts(false, currentNavFilter);
    renderCarouselProducts();
    buildProductsNavbar();
    updateProductSearch();
  }

  toggleBtn?.addEventListener('click', () => {
    if (isOpen) { closeAdmin(); }
    else { openSecretModal(); }
  });

  closeBtn?.addEventListener('click', closeAdmin);
  overlay?.addEventListener('click', closeAdmin);

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      openSecretModal();
    }
  });

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen) closeAdmin(); });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      sections.forEach(s => s.classList.remove('active'));
      const target = document.getElementById(tab.dataset.tab);
      if (target) target.classList.add('active');
      updateAdminCategorySelects();
    });
  });

  window.renderAdminItemsList = renderAdminItemsList;
  window.updateAdminCategorySelects = updateAdminCategorySelects;

  function updateAdminCategorySelects() {
    const svcSelect = document.getElementById('svc-item-category');
    const svcCatList = document.getElementById('services-category-list');
    if (svcSelect) {
      const data = CategoryEngine.getServices();
      svcSelect.innerHTML = Object.keys(data).map(c => `<option value="${c}">${c}</option>`).join('');
    }
    if (svcCatList) {
      const data = CategoryEngine.getServices();
      svcCatList.innerHTML = Object.keys(data).map(c => `
        <div class="category-list-item">
          <span>${c} (${(data[c] || []).length} items)</span>
          <div class="cat-actions">
            <button class="edit-cat" data-type="services" data-name="${c}">✎ Rename</button>
            <button class="del-cat" data-type="services" data-name="${c}">✕ Delete</button>
          </div>
        </div>
      `).join('');

      svcCatList.querySelectorAll('.del-cat').forEach(btn => {
        btn.addEventListener('click', function() {
          if (confirm(`Delete category "${this.dataset.name}" and all its items?`)) {
            CategoryEngine.removeCategoryServices(this.dataset.name);
            reRenderAll('services');
          }
        });
      });
      svcCatList.querySelectorAll('.edit-cat').forEach(btn => {
        btn.addEventListener('click', function() {
          const newName = prompt('New category name:', this.dataset.name);
          if (newName && newName !== this.dataset.name) {
            CategoryEngine.renameCategoryServices(this.dataset.name, newName);
            reRenderAll('services');
          }
        });
      });
    }

    const prodSelect = document.getElementById('prod-item-category');
    const prodCatList = document.getElementById('products-category-list');
    if (prodSelect) {
      const data = CategoryEngine.getProducts();
      prodSelect.innerHTML = Object.keys(data).map(c => `<option value="${c}">${c}</option>`).join('');
    }
    if (prodCatList) {
      const data = CategoryEngine.getProducts();
      prodCatList.innerHTML = Object.keys(data).map(c => `
        <div class="category-list-item">
          <span>${c} (${(data[c] || []).length} items)</span>
          <div class="cat-actions">
            <button class="edit-cat" data-type="products" data-name="${c}">✎ Rename</button>
            <button class="del-cat" data-type="products" data-name="${c}">✕ Delete</button>
          </div>
        </div>
      `).join('');

      prodCatList.querySelectorAll('.del-cat').forEach(btn => {
        btn.addEventListener('click', function() {
          if (confirm(`Delete category "${this.dataset.name}" and all its items?`)) {
            CategoryEngine.removeCategoryProducts(this.dataset.name);
            reRenderAll('products');
          }
        });
      });
      prodCatList.querySelectorAll('.edit-cat').forEach(btn => {
        btn.addEventListener('click', function() {
          const newName = prompt('New category name:', this.dataset.name);
          if (newName && newName !== this.dataset.name) {
            CategoryEngine.renameCategoryProducts(this.dataset.name, newName);
            reRenderAll('products');
          }
        });
      });
    }
  }

  document.getElementById('add-svc-category')?.addEventListener('click', () => {
    const name = document.getElementById('new-svc-category')?.value?.trim();
    if (!name) return alert('Please enter a category name.');
    CategoryEngine.addCategoryServices(name);
    document.getElementById('new-svc-category').value = '';
    reRenderAll('services');
    alert(`✅ Service category "${name}" added!`);
  });

  document.getElementById('add-prod-category')?.addEventListener('click', () => {
    const name = document.getElementById('new-prod-category')?.value?.trim();
    if (!name) return alert('Please enter a category name.');
    CategoryEngine.addCategoryProducts(name);
    document.getElementById('new-prod-category').value = '';
    reRenderAll('products');
    alert(`✅ Product category "${name}" added!`);
  });

  function getFileAsBase64(fileInput, callback) {
    if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
      callback('');
      return;
    }
    const file = fileInput.files[0];
    if (file.size > 5 * 1024 * 1024) {
      alert('⚠️ Image too large! Max 5MB allowed.');
      callback('');
      return;
    }
    const reader = new FileReader();
    reader.onload = function(e) { callback(e.target.result); };
    reader.onerror = function() { alert('❌ Failed to read image file.'); callback(''); };
    reader.readAsDataURL(file);
  }

  document.getElementById('svc-item-image')?.addEventListener('change', function() {
    const nameSpan = document.getElementById('svc-item-image-name');
    if (nameSpan) nameSpan.textContent = this.files.length > 0 ? this.files[0].name : 'No file';
  });
  document.getElementById('prod-item-image')?.addEventListener('change', function() {
    const nameSpan = document.getElementById('prod-item-image-name');
    if (nameSpan) nameSpan.textContent = this.files.length > 0 ? this.files[0].name : 'No file';
  });

  function addItemSync(type) {
    const isService = type === 'services';
    const prefix = isService ? 'svc' : 'prod';
    const cat = document.getElementById(prefix + '-item-category')?.value;
    const name = document.getElementById(prefix + '-item-name')?.value?.trim();
    const price = parseFloat(document.getElementById(prefix + '-item-price')?.value);
    const desc = document.getElementById(prefix + '-item-desc')?.value?.trim();
    const fileInput = document.getElementById(prefix + '-item-image');
    const isNew = document.getElementById(prefix + '-item-new')?.checked || false;
    const isPopular = document.getElementById(prefix + '-item-popular')?.checked || false;

    if (!cat) return alert('❌ Please select a category first. First add a category.');
    if (!name || isNaN(price) || !desc) return alert('❌ Please fill all required fields (Name, Price, Description).');

    // Read image synchronously using FileReader (synchronous with await-like callback)
    const processImage = function(callback) {
      if (fileInput && fileInput.files && fileInput.files.length > 0) {
        const file = fileInput.files[0];
        if (file.size > 5 * 1024 * 1024) {
          alert('⚠️ Image too large! Max 5MB allowed.');
          callback();
          return;
        }
        const reader = new FileReader();
        reader.onload = function(ev) {
          callback(ev.target.result || '');
        };
        reader.onerror = function() {
          callback('');
        };
        reader.readAsDataURL(file);
      } else {
        callback('');
      }
    };

    processImage(function(image) {
      // Add item to storage
      if (isService) {
        CategoryEngine.addServiceItem(cat, { name, price, desc, image, visible: true, isNew, isPopular });
      } else {
        CategoryEngine.addProductItem(cat, { name, price, desc, image, visible: true, isNew, isPopular });
      }

      // Clear form fields
      document.getElementById(prefix + '-item-name').value = '';
      document.getElementById(prefix + '-item-price').value = '';
      document.getElementById(prefix + '-item-desc').value = '';
      if (fileInput) { fileInput.value = ''; }
      const nameSpan = document.getElementById(prefix + '-item-image-name');
      if (nameSpan) nameSpan.textContent = 'No file';

      // Re-render
      reRenderAll(type);
      alert(`✅ "${name}" added to ${isService ? 'Services' : 'Products'} > ${cat}!`);
    });
  }

  document.getElementById('add-svc-item')?.addEventListener('click', () => addItemSync('services'));
  document.getElementById('add-prod-item')?.addEventListener('click', () => addItemSync('products'));

  function renderAdminItemsList() {
    const svcList = document.getElementById('admin-svc-items-list');
    const prodList = document.getElementById('admin-prod-items-list');

    if (svcList) {
      const data = CategoryEngine.getServices();
      let html = '';
      let hasItems = false;
      Object.keys(data).forEach(cat => {
        (data[cat] || []).forEach(item => {
          hasItems = true;
          const visIcon = item.visible !== false ? '🟢' : '🔴';
          const newIcon = item.isNew ? '✅' : '⬜';
          const popIcon = item.isPopular ? '⭐' : '☆';
          html += `
            <div class="category-list-item" data-cat="${cat}" data-id="${item.id}">
              <span style="display:flex;align-items:center;gap:8px;overflow:hidden;">
                ${item.image ? `<img src="${item.image}" style="width:28px;height:28px;border-radius:6px;object-fit:cover;flex-shrink:0;">` : `<span style="width:28px;height:28px;border-radius:6px;background:var(--bg-card);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:0.7rem;">⚡</span>`}
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong>${item.name}</strong> <span style="color:var(--text-muted);font-size:0.75rem;">($${item.price} · ${cat})</span></span>
              </span>
              <div class="cat-actions">
                <button class="toggle-flag-item" data-type="services" data-cat="${cat}" data-id="${item.id}" data-flag="isNew" title="Toggle New" style="padding:4px 6px;border-radius:6px;border:1px solid var(--border-color);background:none;font-size:0.8rem;cursor:pointer;">${newIcon}</button>
                <button class="toggle-flag-item" data-type="services" data-cat="${cat}" data-id="${item.id}" data-flag="isPopular" title="Toggle Popular" style="padding:4px 6px;border-radius:6px;border:1px solid var(--border-color);background:none;font-size:0.8rem;cursor:pointer;">${popIcon}</button>
                <button class="toggle-vis-item" data-type="services" data-cat="${cat}" data-id="${item.id}" title="Toggle Visibility" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-color);background:none;font-size:0.85rem;cursor:pointer;">${visIcon}</button>
                <button class="edit-admin-item" data-type="services" data-cat="${cat}" data-id="${item.id}" style="padding:4px 10px;border-radius:6px;border:1px solid var(--border-color);background:none;color:var(--cyan);font-size:0.78rem;cursor:pointer;">✎</button>
                <button class="del-admin-item" data-type="services" data-cat="${cat}" data-id="${item.id}" style="padding:4px 10px;border-radius:6px;border:1px solid var(--border-color);background:none;color:#ff4444;font-size:0.78rem;cursor:pointer;">✕</button>
              </div>
            </div>
          `;
        });
      });
      svcList.innerHTML = hasItems ? html : '<p style="color:var(--text-muted);font-size:0.82rem;text-align:center;padding:20px;">No service items yet.</p>';
    }

    if (prodList) {
      const data = CategoryEngine.getProducts();
      let html = '';
      let hasItems = false;
      Object.keys(data).forEach(cat => {
        (data[cat] || []).forEach(item => {
          hasItems = true;
          const visIcon = item.visible !== false ? '🟢' : '🔴';
          const newIcon = item.isNew ? '✅' : '⬜';
          const popIcon = item.isPopular ? '⭐' : '☆';
          html += `
            <div class="category-list-item" data-cat="${cat}" data-id="${item.id}">
              <span style="display:flex;align-items:center;gap:8px;overflow:hidden;">
                ${item.image ? `<img src="${item.image}" style="width:28px;height:28px;border-radius:6px;object-fit:cover;flex-shrink:0;">` : `<span style="width:28px;height:28px;border-radius:6px;background:var(--bg-card);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:0.7rem;">📦</span>`}
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong>${item.name}</strong> <span style="color:var(--text-muted);font-size:0.75rem;">($${item.price} · ${cat})</span></span>
              </span>
              <div class="cat-actions">
                <button class="toggle-flag-item" data-type="products" data-cat="${cat}" data-id="${item.id}" data-flag="isNew" title="Toggle New" style="padding:4px 6px;border-radius:6px;border:1px solid var(--border-color);background:none;font-size:0.8rem;cursor:pointer;">${newIcon}</button>
                <button class="toggle-flag-item" data-type="products" data-cat="${cat}" data-id="${item.id}" data-flag="isPopular" title="Toggle Popular" style="padding:4px 6px;border-radius:6px;border:1px solid var(--border-color);background:none;font-size:0.8rem;cursor:pointer;">${popIcon}</button>
                <button class="toggle-vis-item" data-type="products" data-cat="${cat}" data-id="${item.id}" title="Toggle Visibility" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border-color);background:none;font-size:0.85rem;cursor:pointer;">${visIcon}</button>
                <button class="edit-admin-item" data-type="products" data-cat="${cat}" data-id="${item.id}" style="padding:4px 10px;border-radius:6px;border:1px solid var(--border-color);background:none;color:var(--cyan);font-size:0.78rem;cursor:pointer;">✎</button>
                <button class="del-admin-item" data-type="products" data-cat="${cat}" data-id="${item.id}" style="padding:4px 10px;border-radius:6px;border:1px solid var(--border-color);background:none;color:#ff4444;font-size:0.78rem;cursor:pointer;">✕</button>
              </div>
            </div>
          `;
        });
      });
      prodList.innerHTML = hasItems ? html : '<p style="color:var(--text-muted);font-size:0.82rem;text-align:center;padding:20px;">No product items yet.</p>';
    }

    // Toggle flags
    document.querySelectorAll('.toggle-flag-item').forEach(btn => {
      btn.addEventListener('click', function() {
        const type = this.dataset.type;
        const cat = this.dataset.cat;
        const id = this.dataset.id;
        const flag = this.dataset.flag;
        if (type === 'services') {
          if (flag === 'isNew') CategoryEngine.toggleServiceNew(cat, id);
          else CategoryEngine.toggleServicePopular(cat, id);
          reRenderAll('services');
        } else {
          if (flag === 'isNew') CategoryEngine.toggleProductNew(cat, id);
          else CategoryEngine.toggleProductPopular(cat, id);
          reRenderAll('products');
        }
      });
    });

    document.querySelectorAll('.toggle-vis-item').forEach(btn => {
      btn.addEventListener('click', function() {
        const type = this.dataset.type;
        const cat = this.dataset.cat;
        const id = this.dataset.id;
        if (type === 'services') { CategoryEngine.toggleServiceVisibility(cat, id); reRenderAll('services'); }
        else { CategoryEngine.toggleProductVisibility(cat, id); reRenderAll('products'); }
      });
    });

    document.querySelectorAll('.del-admin-item').forEach(btn => {
      btn.addEventListener('click', function() {
        if (!confirm('Delete this item?')) return;
        const type = this.dataset.type;
        const cat = this.dataset.cat;
        const id = this.dataset.id;
        if (type === 'services') { CategoryEngine.removeServiceItem(cat, id); reRenderAll('services'); }
        else { CategoryEngine.removeProductItem(cat, id); reRenderAll('products'); }
      });
    });

    document.querySelectorAll('.edit-admin-item').forEach(btn => {
      btn.addEventListener('click', function() {
        const type = this.dataset.type;
        const cat = this.dataset.cat;
        const id = this.dataset.id;
        const data = type === 'services' ? CategoryEngine.getServices() : CategoryEngine.getProducts();
        const items = data[cat] || [];
        const item = items.find(i => i.id === id);
        if (!item) return;

        const newName = prompt('Edit name:', item.name);
        if (newName === null) return;
        const newDesc = prompt('Edit description:', item.desc || item.description || '');
        if (newDesc === null) return;
        const newPrice = parseFloat(prompt('Edit price ($):', item.price.toString()));
        if (isNaN(newPrice)) return;

        if (type === 'services') { CategoryEngine.editServiceItem(cat, id, { name: newName, desc: newDesc, price: newPrice }); reRenderAll('services'); }
        else { CategoryEngine.editProductItem(cat, id, { name: newName, desc: newDesc, price: newPrice }); reRenderAll('products'); }
      });
    });
  }

  updateAdminCategorySelects();
})();

// ============================================================
// 15. CV & PORTFOLIO MODAL
// ============================================================
function openCvModal() {
  const modal = document.getElementById('cv-modal');
  if (modal) modal.classList.add('open');
}

function closeCvModal() {
  const modal = document.getElementById('cv-modal');
  if (modal) modal.classList.remove('open');
}

function openPortfolioModal() {
  const modal = document.getElementById('portfolio-modal');
  if (modal) modal.classList.add('open');
  // Populate portfolio items from products
  const container = document.getElementById('portfolio-items');
  if (container) {
    const data = CategoryEngine.getProducts();
    const allItems = [];
    Object.keys(data).forEach(cat => {
      (data[cat] || []).forEach(item => {
        if (item.visible !== false) {
          allItems.push({ ...item, category: cat });
        }
      });
    });
    const items = allItems.slice(0, 12);
    container.innerHTML = items.length === 0
      ? '<p style="color:var(--text-muted);font-size:0.85rem;grid-column:1/-1;text-align:center;">No products yet. Add via Admin Panel.</p>'
      : items.map(p => `
        <div class="portfolio-item">
          ${p.image ? `<img src="${p.image}" alt="${p.name}" class="portfolio-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="portfolio-placeholder" style="display:none;">📦</div>` : `<div class="portfolio-placeholder">📦</div>`}
          <h4>${p.name}</h4>
          <p>${p.category} · $${p.price}</p>
        </div>
      `).join('');
  }
}

function closePortfolioModal() {
  const modal = document.getElementById('portfolio-modal');
  if (modal) modal.classList.remove('open');
}

function printModal(modalId) {
  const content = document.getElementById(modalId)?.querySelector('.modal-content-print');
  if (!content) return;
  const win = window.open('', '_blank');
  if (!win) { alert('Please allow popups to print.'); return; }
  win.document.write(`<html><head><title>Print</title>
    <style>
      @page { margin: 15mm; }
      body { font-family: 'Segoe UI', Arial, sans-serif; color: #000; background: #fff; line-height: 1.6; padding: 20px; }
      h1, h2, h3 { color: #0a0a0a; }
      .cv-header { text-align: center; border-bottom: 2px solid #00f0ff; padding-bottom: 15px; margin-bottom: 20px; }
      .cv-header h1 { margin: 0; font-size: 28px; color: #050505; }
      .cv-header p { margin: 5px 0; font-size: 14px; color: #555; }
      .cv-section { margin-bottom: 18px; }
      .cv-section h2 { font-size: 18px; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 10px; color: #00a0b0; }
      .cv-section ul { margin: 5px 0; padding-left: 20px; }
      .cv-section li { margin-bottom: 4px; font-size: 13px; }
      .skills-tags { display: flex; flex-wrap: wrap; gap: 6px; }
      .skills-tags span { background: #f0f0f0; padding: 3px 10px; border-radius: 4px; font-size: 12px; }
      .portfolio-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px,1fr)); gap: 12px; }
      .portfolio-item { border: 1px solid #ddd; border-radius: 8px; padding: 12px; text-align: center; }
      .portfolio-item h4 { margin: 6px 0; font-size: 14px; }
      .portfolio-item p { font-size: 12px; color: #555; }
      .btn-print { position: fixed; top: 10px; right: 10px; padding: 10px 20px; background: #00f0ff; color: #000; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; z-index: 999; }
      @media print { .btn-print { display: none; } }
    </style></head><body>
    <button class="btn-print" onclick="window.print()">🖨️ Print</button>
    ${content.innerHTML}
  </body></html>`);
  win.document.close();
}

// ============================================================
// 16. SCROLL REVEAL
// ============================================================
(function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.service-card, .product-card, .support-card, .timeline-item, .skill-tag, .stat-card, .user-rating-card, .rating-display, .item-card, .category-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    obs.observe(el);
  });
})();

// ============================================================
// 17. SMOOTH SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const h = this.getAttribute('href');
    if (!h || h === '#') return;
    e.preventDefault();
    document.querySelector(h)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ============================================================
// 18. COUNTER ANIMATION
// ============================================================
(function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.count) || 0;
        let cur = 0;
        const step = Math.ceil(target / 60);
        const int = setInterval(() => { cur += step; if (cur >= target) { cur = target; clearInterval(int); } el.textContent = cur + (el.dataset.suffix || ''); }, 25);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.stat-number').forEach(n => obs.observe(n));
})();

// ============================================================
// 19. ADMIN CONTACT BUTTON
// ============================================================
document.getElementById('admin-contact-btn')?.addEventListener('click', () => {
  const modal = document.getElementById('secret-modal');
  if (modal) modal.classList.add('open');
  const input = document.getElementById('secret-key-input');
  if (input) { input.value = ''; input.focus(); }
});

// ============================================================
// 20. CV & PORTFOLIO BUTTONS
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('view-cv-btn')?.addEventListener('click', (e) => { e.preventDefault(); openCvModal(); });
  document.getElementById('view-portfolio-btn')?.addEventListener('click', (e) => { e.preventDefault(); openPortfolioModal(); });
  document.getElementById('close-cv-modal')?.addEventListener('click', closeCvModal);
  document.getElementById('close-portfolio-modal')?.addEventListener('click', closePortfolioModal);
  document.getElementById('cv-modal-overlay')?.addEventListener('click', closeCvModal);
  document.getElementById('portfolio-modal-overlay')?.addEventListener('click', closePortfolioModal);
  document.getElementById('print-cv-btn')?.addEventListener('click', () => printModal('cv-modal'));
  document.getElementById('print-portfolio-btn')?.addEventListener('click', () => printModal('portfolio-modal'));

  // Initial render
  renderServices(false);
  renderProducts(false, 'all');
  renderCarouselProducts();
  buildProductsNavbar();
  initProductSearch();
});