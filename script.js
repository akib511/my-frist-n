
/**
 * ElectroMart – script.js
 * Handles: SPA routing, product data, cart, search,
 *          filters, modals, dark mode, animations, forms
 */

'use strict';

/* ======================================================
   1. DATA – Products, Categories, Testimonials
   ====================================================== */

const CATEGORIES = [
  { id: 'wires',      name: 'Electrical Wires',    icon: '🔌', count: 42 },
  { id: 'switches',   name: 'Switches & Sockets',  icon: '🔘', count: 38 },
  { id: 'breakers',   name: 'Circuit Breakers',    icon: '⚡', count: 26 },
  { id: 'lights',     name: 'LED Lights',          icon: '💡', count: 64 },
  { id: 'fans',       name: 'Fans',                icon: '🌀', count: 31 },
  { id: 'industrial', name: 'Industrial Equipment',icon: '🏭', count: 19 },
  { id: 'tools',      name: 'Power Tools',         icon: '🔧', count: 47 },
];

const PRODUCTS = [
  {
    id: 1,
    name: 'CU-PVC 2.5mm² Copper Wire (100m)',
    category: 'Electrical Wires',
    catId: 'wires',
    price: 3850,
    oldPrice: 4500,
    rating: 4.8,
    reviews: 214,
    badge: 'hot',
    icon: '🔌',
    desc: 'BDS-certified 2.5mm² annealed copper conductor with PVC insulation. Flame retardant and heat resistant up to 70°C. Ideal for home and office wiring.',
    specs: { 'Conductor': 'Pure Copper', 'Insulation': 'PVC', 'Voltage': '450/750V', 'Length': '100 metres', 'Standard': 'BDS IEC 60227' },
    featured: true, bestseller: true,
  },
  {
    id: 2,
    name: 'Legrand Arteor 2-Gang Switch',
    category: 'Switches & Sockets',
    catId: 'switches',
    price: 680,
    oldPrice: 850,
    rating: 4.9,
    reviews: 187,
    badge: 'new',
    icon: '🔘',
    desc: 'Premium Legrand Arteor series 2-gang switch with modern design and durable polycarbonate body. Push-button mechanism for smooth operation.',
    specs: { 'Brand': 'Legrand', 'Type': '2-Gang', 'Current': '16A', 'Voltage': '250V', 'Material': 'Polycarbonate' },
    featured: true, bestseller: true,
  },
  {
    id: 3,
    name: 'Schneider MCB 32A Single Pole',
    category: 'Circuit Breakers',
    catId: 'breakers',
    price: 1250,
    oldPrice: null,
    rating: 4.7,
    reviews: 98,
    badge: null,
    icon: '⚡',
    desc: 'Schneider Electric Acti9 series miniature circuit breaker. B-curve trip characteristic, ideal for protecting residential and light commercial circuits.',
    specs: { 'Brand': 'Schneider', 'Poles': '1P', 'Rating': '32A', 'Breaking Capacity': '6kA', 'Standard': 'IEC 60898-1' },
    featured: true, bestseller: false,
  },
  {
    id: 4,
    name: 'Philips CorePro LED Bulb 13W',
    category: 'LED Lights',
    catId: 'lights',
    price: 245,
    oldPrice: 320,
    rating: 4.6,
    reviews: 432,
    badge: 'sale',
    icon: '💡',
    desc: 'Philips CorePro LED replacing 100W incandescent. Warm white (3000K), 1521 lumens, 25,000-hour lifespan and 88% energy savings.',
    specs: { 'Brand': 'Philips', 'Wattage': '13W', 'Equivalent': '100W', 'Lumens': '1521 lm', 'Lifespan': '25,000 hrs' },
    featured: true, bestseller: true,
  },
  {
    id: 5,
    name: 'Vision Ceiling Fan 56" (5 Blade)',
    category: 'Fans',
    catId: 'fans',
    price: 4200,
    oldPrice: 5000,
    rating: 4.5,
    reviews: 321,
    badge: 'sale',
    icon: '🌀',
    desc: 'Vision 56" 5-blade ceiling fan with copper motor for durability and low power consumption. 3-speed regulator included, quiet operation.',
    specs: { 'Brand': 'Vision', 'Blade Span': '56 inches', 'Blades': '5', 'Motor': 'Copper', 'Power': '70W' },
    featured: false, bestseller: true,
  },
  {
    id: 6,
    name: 'ABB 3-Phase Main Switch 100A',
    category: 'Industrial Equipment',
    catId: 'industrial',
    price: 18500,
    oldPrice: null,
    rating: 4.9,
    reviews: 47,
    badge: null,
    icon: '🏭',
    desc: 'ABB OT series 3-phase disconnector/main switch rated 100A for industrial distribution boards. Safe isolation under full load.',
    specs: { 'Brand': 'ABB', 'Poles': '3P', 'Rated Current': '100A', 'Voltage': '690V AC', 'Standard': 'IEC 60947-3' },
    featured: true, bestseller: false,
  },
  {
    id: 7,
    name: 'Bosch GSB 18V Cordless Drill',
    category: 'Power Tools',
    catId: 'tools',
    price: 12800,
    oldPrice: 14500,
    rating: 4.8,
    reviews: 163,
    badge: 'hot',
    icon: '🔧',
    desc: 'Bosch GSB 18V-55 cordless impact drill. 55Nm torque, 2-speed gearbox, 13mm keyless chuck. 2×2Ah batteries and charger included.',
    specs: { 'Brand': 'Bosch', 'Voltage': '18V', 'Torque': '55Nm', 'Chuck': '13mm', 'Battery': '2×2Ah Li-Ion' },
    featured: true, bestseller: false,
  },
  {
    id: 8,
    name: 'CU-XLPE 4mm² Power Cable (50m)',
    category: 'Electrical Wires',
    catId: 'wires',
    price: 4200,
    oldPrice: 5100,
    rating: 4.7,
    reviews: 89,
    badge: null,
    icon: '🔌',
    desc: 'Cross-linked polyethylene (XLPE) insulated copper power cable rated for higher temperatures and mechanical stress. Suitable for underground or conduit installation.',
    specs: { 'Conductor': 'Copper', 'Insulation': 'XLPE', 'Voltage': '0.6/1kV', 'Length': '50 metres', 'Core': 'Single' },
    featured: false, bestseller: false,
  },
  {
    id: 9,
    name: 'Anchor Roma 6A 3-Pin Socket',
    category: 'Switches & Sockets',
    catId: 'switches',
    price: 320,
    oldPrice: null,
    rating: 4.4,
    reviews: 276,
    badge: null,
    icon: '🔘',
    desc: 'Anchor Roma ISI-marked 3-pin socket with safety shutter. Suitable for all BS-type plugs. Polycarbonate body, robust brass contacts.',
    specs: { 'Brand': 'Anchor', 'Rating': '6A / 250V', 'Type': '3-pin with shutter', 'Material': 'Polycarbonate', 'Standard': 'ISI Marked' },
    featured: false, bestseller: true,
  },
  {
    id: 10,
    name: 'Havells 60A RCCB (30mA)',
    category: 'Circuit Breakers',
    catId: 'breakers',
    price: 2850,
    oldPrice: 3200,
    rating: 4.8,
    reviews: 112,
    badge: 'new',
    icon: '⚡',
    desc: 'Havells double-pole RCCB 60A with 30mA sensitivity. Provides protection against earth leakage currents to prevent electric shocks.',
    specs: { 'Brand': 'Havells', 'Type': 'RCCB 2P', 'Current': '60A', 'Sensitivity': '30mA', 'Standard': 'IEC 61008' },
    featured: false, bestseller: false,
  },
  {
    id: 11,
    name: 'Osram LEDVANCE Tube 18W 4ft',
    category: 'LED Lights',
    catId: 'lights',
    price: 380,
    oldPrice: 480,
    rating: 4.5,
    reviews: 291,
    badge: 'sale',
    icon: '💡',
    desc: 'Osram SubstiTUBE T8 LED 4-foot replacement for fluorescent tubes. Daylight (6500K), 2000 lumens, 50,000-hour lifespan with instant start.',
    specs: { 'Brand': 'Osram', 'Wattage': '18W', 'Length': '1200mm (4ft)', 'Color': '6500K Daylight', 'Lumens': '2000 lm' },
    featured: false, bestseller: true,
  },
  {
    id: 12,
    name: 'General Rechargeable Table Fan 16"',
    category: 'Fans',
    catId: 'fans',
    price: 3500,
    oldPrice: 4000,
    rating: 4.3,
    reviews: 178,
    badge: null,
    icon: '🌀',
    desc: 'General 16-inch rechargeable table fan with built-in 7.5Ah battery. Up to 8 hours of runtime, 3 speeds, USB charging port, and LED night light.',
    specs: { 'Brand': 'General', 'Size': '16 inches', 'Battery': '7.5Ah', 'Runtime': 'Up to 8 hours', 'Extras': 'USB Port, LED' },
    featured: false, bestseller: false,
  },
  {
    id: 13,
    name: 'Siemens 3-Phase Energy Meter',
    category: 'Industrial Equipment',
    catId: 'industrial',
    price: 9800,
    oldPrice: null,
    rating: 4.7,
    reviews: 34,
    badge: null,
    icon: '🏭',
    desc: 'Siemens SENTRON PAC 3200 3-phase energy meter with integrated display. Measures kWh, kVArh, max demand, power factor and harmonics.',
    specs: { 'Brand': 'Siemens', 'Phases': '3-Phase', 'Accuracy': 'Class 1', 'Display': 'LCD', 'Standard': 'IEC 62053' },
    featured: false, bestseller: false,
  },
  {
    id: 14,
    name: 'Makita Angle Grinder 4.5" 850W',
    category: 'Power Tools',
    catId: 'tools',
    price: 6500,
    oldPrice: 7800,
    rating: 4.6,
    reviews: 224,
    badge: 'hot',
    icon: '🔧',
    desc: 'Makita GA4530 4.5-inch angle grinder with 850W motor and 11,000 RPM. Labyrinth construction protects motor from dust. Large trigger switch for comfort.',
    specs: { 'Brand': 'Makita', 'Power': '850W', 'Disc Size': '115mm (4.5")', 'Speed': '11,000 RPM', 'Weight': '1.7 kg' },
    featured: false, bestseller: true,
  },
  {
    id: 15,
    name: 'RFL 1.5mm² Flexible Wire (100m)',
    category: 'Electrical Wires',
    catId: 'wires',
    price: 2200,
    oldPrice: 2600,
    rating: 4.3,
    reviews: 143,
    badge: null,
    icon: '🔌',
    desc: 'RFL flexible copper conductor wire with PVC insulation. 1.5mm² cross-section suitable for light points, switches, and low-current circuits. BDS certified.',
    specs: { 'Brand': 'RFL', 'Cross Section': '1.5mm²', 'Insulation': 'PVC', 'Voltage': '450/750V', 'Length': '100m' },
    featured: false, bestseller: false,
  },
  {
    id: 16,
    name: 'GM Modular Dimmer Switch 500W',
    category: 'Switches & Sockets',
    catId: 'switches',
    price: 950,
    oldPrice: 1100,
    rating: 4.4,
    reviews: 91,
    badge: null,
    icon: '🔘',
    desc: 'GM Modular rotary dimmer switch with smooth dimming control for incandescent and halogen loads. Flush mounted, matte white finish, compatible with GM modular frames.',
    specs: { 'Brand': 'GM Modular', 'Type': 'Rotary Dimmer', 'Load': '500W', 'Voltage': '230V', 'Compatible': 'Incandescent/Halogen' },
    featured: false, bestseller: false,
  },
  {
    id: 17,
    name: 'Panasonic Wall Fan 16" (3 Speed)',
    category: 'Fans',
    catId: 'fans',
    price: 3200,
    oldPrice: null,
    rating: 4.6,
    reviews: 156,
    badge: 'new',
    icon: '🌀',
    desc: 'Panasonic F-M16A3 wall-mounted fan with 3-speed settings and oscillation. Powerful 50W copper motor, quiet at 48dB, includes timer and remote control.',
    specs: { 'Brand': 'Panasonic', 'Size': '16 inches', 'Speeds': '3', 'Power': '50W', 'Noise': '48 dB' },
    featured: false, bestseller: true,
  },
  {
    id: 18,
    name: 'Eaton 100A Distribution Board (12 Way)',
    category: 'Industrial Equipment',
    catId: 'industrial',
    price: 24500,
    oldPrice: 28000,
    rating: 4.8,
    reviews: 28,
    badge: null,
    icon: '🏭',
    desc: 'Eaton 12-way TPN distribution board with 100A incomer and galvanised steel enclosure. Suitable for residential and small commercial installations.',
    specs: { 'Brand': 'Eaton', 'Ways': '12', 'Incomer': '100A TPN', 'IP Rating': 'IP41', 'Enclosure': 'Galvanised Steel' },
    featured: false, bestseller: false,
  },
  {
    id: 19,
    name: 'Stanley FatMax Cordless Jigsaw 18V',
    category: 'Power Tools',
    catId: 'tools',
    price: 8400,
    oldPrice: 9500,
    rating: 4.5,
    reviews: 77,
    badge: null,
    icon: '🔧',
    desc: 'Stanley FatMax 18V cordless jigsaw with 3-orbital cutting modes. 3,000 SPM variable speed, tool-free blade change, LED work light. Battery included.',
    specs: { 'Brand': 'Stanley', 'Voltage': '18V', 'Max Speed': '3,000 SPM', 'Orbital Modes': '3', 'Battery': '1×2Ah Li-Ion' },
    featured: false, bestseller: false,
  },
  {
    id: 20,
    name: 'Osram LED Floodlight 50W Outdoor',
    category: 'LED Lights',
    catId: 'lights',
    price: 1850,
    oldPrice: 2200,
    rating: 4.7,
    reviews: 138,
    badge: 'hot',
    icon: '💡',
    desc: 'Osram 50W LED flood light for outdoor areas. IP65 waterproof, 4500 lumens, 6500K daylight, 120° wide beam. Suitable for parking, sports courts, and gardens.',
    specs: { 'Brand': 'Osram', 'Power': '50W', 'Lumens': '4500 lm', 'IP Rating': 'IP65', 'Beam Angle': '120°' },
    featured: true, bestseller: true,
  },
  {
    id: 21,
    name: 'Siemens 5SY MCB 16A Type B',
    category: 'Circuit Breakers',
    catId: 'breakers',
    price: 920,
    oldPrice: null,
    rating: 4.8,
    reviews: 67,
    badge: null,
    icon: '⚡',
    desc: 'Siemens SENTRON 5SY single-pole MCB 16A Type-B curve. 6kA breaking capacity for residential circuits. IEC 60898-1 certified.',
    specs: { 'Brand': 'Siemens', 'Poles': '1P', 'Current': '16A', 'Curve': 'Type B', 'Breaking Capacity': '6kA' },
    featured: false, bestseller: false,
  },
  {
    id: 22,
    name: 'Singer Table Fan 12" (Turbo)',
    category: 'Fans',
    catId: 'fans',
    price: 1800,
    oldPrice: 2100,
    rating: 4.2,
    reviews: 204,
    badge: 'sale',
    icon: '🌀',
    desc: 'Singer 12-inch high-speed table fan with turbo blade design. 3-speed control, 360° oscillation, cool blue LED indicator, compact and portable design.',
    specs: { 'Brand': 'Singer', 'Size': '12 inches', 'Type': 'Turbo Table', 'Speeds': '3', 'Oscillation': '360°' },
    featured: false, bestseller: false,
  },
];

const TESTIMONIALS = [
  { name: 'Kamal Uddin', role: 'Electrical Contractor', text: 'Been ordering from ElectroMart for 3 years. The Schneider MCBs and Legrand switches are always genuine. Delivery is reliable and prices are competitive.', stars: 5, color: '#1E5FFF' },
  { name: 'Nusrat Jahan', role: 'Interior Designer', text: 'I specify Philips LED products for all my residential projects. ElectroMart is my go-to supplier — excellent stock availability and quick dispatch.', stars: 5, color: '#FF6B00' },
  { name: 'Rahim Howlader', role: 'Building Manager', text: 'Ordered an ABB distribution board and wiring for our 8-floor building. Everything was exactly as described, certified, and arrived on time. Great service.', stars: 5, color: '#10B981' },
  { name: 'Sumaiya Begum', role: 'Homeowner', text: 'Bought fans, bulbs, and switches for my new apartment. The products are high quality and the free delivery saved me a lot. Will definitely order again.', stars: 4, color: '#8B5CF6' },
  { name: 'Tariq Ahmed', role: 'Factory Supervisor', text: 'The 3-phase equipment and industrial gear from ElectroMart meet all our specs. The team helped us find the right energy meter for our needs.', stars: 5, color: '#0A1628' },
  { name: 'Fariha Islam', role: 'Small Business Owner', text: 'Quick delivery, authentic brands, easy returns. I set up my café with their LED lights and they look beautiful. Really happy with the purchase.', stars: 5, color: '#EF4444' },
];

/* ======================================================
   2. STATE
   ====================================================== */

let cart = JSON.parse(localStorage.getItem('em_cart') || '[]');
let currentPage = 'home';
let activeCategory = null;
let maxPrice = 50000;
let minRating = 0;
let sortMode = 'default';
let searchTerm = '';

/* ======================================================
   3. INIT
   ====================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  initNavbar();
  initCart();
  renderCategories();
  renderFeaturedProducts();
  renderBestSellers();
  renderTestimonials();
  initBestsellerTabs();
  initFilters();
  initProductsPage();
  initSearch();
  initRevealAnimations();
  updateCartUI();
});

/* ======================================================
   4. LOADER
   ====================================================== */

function initLoader() {
  const loader = document.getElementById('loader');
  // After progress animation (~1.8s), hide loader
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);
  document.body.style.overflow = 'hidden';
}

/* ======================================================
   5. DARK / LIGHT MODE
   ====================================================== */

function initTheme() {
  const saved = localStorage.getItem('em_theme') || 'light';
  document.body.classList.toggle('dark-mode', saved === 'dark');

  document.getElementById('themeToggle').addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('em_theme', isDark ? 'dark' : 'light');
  });
}

/* ======================================================
   6. NAVBAR
   ====================================================== */

function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const hamburger= document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Sticky shadow
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Mobile menu
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close mobile menu on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

/* ======================================================
   7. SPA NAVIGATION
   ====================================================== */

function navigate(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  // Re-render products page content on visit
  if (page === 'products') {
    renderAllProducts();
  }

  // Close any open mobile menu
  document.getElementById('navLinks').classList.remove('open');
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function filterAndGo(category) {
  activeCategory = category;
  navigate('products');
  renderAllProducts();
}

/* ======================================================
   8. CATEGORIES RENDER
   ====================================================== */

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card reveal" role="button" tabindex="0"
         onclick="filterAndGo('${cat.name}')"
         onkeydown="if(event.key==='Enter')filterAndGo('${cat.name}')"
         aria-label="Browse ${cat.name}">
      <div class="category-icon">${cat.icon}</div>
      <span class="category-name">${cat.name}</span>
      <span class="category-count">${cat.count} items</span>
    </div>
  `).join('');
}

/* ======================================================
   9. PRODUCT CARD BUILDER
   ====================================================== */

function buildProductCard(product, delay = 0) {
  const stars = buildStars(product.rating);
  const badgeHTML = product.badge
    ? `<span class="product-card-badge badge-${product.badge}">${product.badge.toUpperCase()}</span>`
    : '';
  const oldPriceHTML = product.oldPrice
    ? `<span class="product-old-price">৳${product.oldPrice.toLocaleString()}</span>`
    : '';

  return `
    <article class="product-card reveal" style="animation-delay:${delay}ms"
             data-id="${product.id}" tabindex="0"
             aria-label="${product.name}">
      ${badgeHTML}
      <div class="product-image" onclick="openModal(${product.id})">
        <span>${product.icon}</span>
        <div class="product-image-overlay">
          <button class="overlay-btn" onclick="event.stopPropagation();openModal(${product.id})">Quick View</button>
          <button class="overlay-btn" onclick="event.stopPropagation();addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-cat">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-stars">${stars}<span class="star-count">(${product.reviews})</span></div>
        <div class="product-pricing">
          <span class="product-price">৳${product.price.toLocaleString()}</span>
          ${oldPriceHTML}
        </div>
      </div>
      <div class="product-card-footer">
        <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        <button class="btn-wishlist" aria-label="Add to wishlist" onclick="showToast('Added to wishlist!','info')">♡</button>
      </div>
    </article>
  `;
}

function buildStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating))       html += '<span class="star">★</span>';
    else if (i - 0.5 <= rating)        html += '<span class="star">½</span>';
    else                               html += '<span class="star" style="opacity:0.3">★</span>';
  }
  return html;
}

/* ======================================================
   10. FEATURED PRODUCTS
   ====================================================== */

function renderFeaturedProducts() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 8);
  grid.innerHTML = featured.map((p, i) => buildProductCard(p, i * 80)).join('');
  initRevealAnimations();
}

/* ======================================================
   11. BEST SELLERS
   ====================================================== */

function renderBestSellers(tab = 'all') {
  const grid = document.getElementById('bestsellerGrid');
  if (!grid) return;

  let products = PRODUCTS.filter(p => p.bestseller);

  if (tab === 'wires')   products = products.filter(p => p.catId === 'wires');
  if (tab === 'lights')  products = products.filter(p => p.catId === 'lights');
  if (tab === 'switches')products = products.filter(p => p.catId === 'switches');

  grid.innerHTML = products.length
    ? products.map((p, i) => buildProductCard(p, i * 80)).join('')
    : '<p style="text-align:center;color:var(--text-muted);padding:48px 0;grid-column:1/-1;">No products in this tab.</p>';

  initRevealAnimations();
}

function initBestsellerTabs() {
  document.querySelectorAll('.bestseller-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.bestseller-tabs .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderBestSellers(tab.dataset.tab);
    });
  });
}

/* ======================================================
   12. TESTIMONIALS
   ====================================================== */

function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card reveal">
      <div class="testimonial-stars">${'<span>★</span>'.repeat(t.stars)}</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar" style="background:${t.color}">${t.name.split(' ').map(n=>n[0]).join('')}</div>
        <div>
          <p class="testimonial-name">${t.name}</p>
          <p class="testimonial-role">${t.role}</p>
        </div>
      </div>
    </div>
  `).join('');
}

/* ======================================================
   13. PRODUCTS PAGE
   ====================================================== */

function initProductsPage() {
  // Category filter buttons
  const filterCats = document.getElementById('filterCategories');
  if (!filterCats) return;

  const allBtn = `<button class="filter-cat-btn active" data-cat="" onclick="setCatFilter(this,'')">All Categories</button>`;
  const catBtns = CATEGORIES.map(c =>
    `<button class="filter-cat-btn" data-cat="${c.name}" onclick="setCatFilter(this,'${c.name}')">${c.icon} ${c.name}</button>`
  ).join('');
  filterCats.innerHTML = allBtn + catBtns;

  // Price range
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  priceRange.addEventListener('input', () => {
    maxPrice = parseInt(priceRange.value);
    priceValue.textContent = '৳' + maxPrice.toLocaleString();
    renderAllProducts();
  });

  // Rating filter
  document.querySelectorAll('input[name="rating"]').forEach(radio => {
    radio.addEventListener('change', () => {
      minRating = parseFloat(radio.value);
      renderAllProducts();
    });
  });

  // Sort
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderAllProducts();
  });
}

function setCatFilter(btn, cat) {
  activeCategory = cat || null;
  document.querySelectorAll('.filter-cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAllProducts();
}

function renderAllProducts() {
  const grid       = document.getElementById('allProductsGrid');
  const noResults  = document.getElementById('noResults');
  const countEl    = document.getElementById('productCount');
  if (!grid) return;

  let products = [...PRODUCTS];

  // Category filter
  if (activeCategory) products = products.filter(p => p.category === activeCategory);

  // Price filter
  products = products.filter(p => p.price <= maxPrice);

  // Rating filter
  if (minRating > 0) products = products.filter(p => p.rating >= minRating);

  // Search filter
  if (searchTerm) {
    const t = searchTerm.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(t) ||
      p.category.toLowerCase().includes(t) ||
      p.desc.toLowerCase().includes(t)
    );
  }

  // Sort
  switch (sortMode) {
    case 'price-asc':  products.sort((a,b) => a.price - b.price); break;
    case 'price-desc': products.sort((a,b) => b.price - a.price); break;
    case 'rating':     products.sort((a,b) => b.rating - a.rating); break;
    case 'name':       products.sort((a,b) => a.name.localeCompare(b.name)); break;
    default: break;
  }

  // Update count
  if (countEl) countEl.textContent = `Showing ${products.length} product${products.length !== 1 ? 's' : ''}${activeCategory ? ' in ' + activeCategory : ''}`;

  // Toggle no-results
  noResults.style.display = products.length === 0 ? 'flex' : 'none';
  grid.style.display       = products.length === 0 ? 'none' : 'grid';

  grid.innerHTML = products.map((p, i) => buildProductCard(p, i * 60)).join('');
  initRevealAnimations();
}

function resetFilters() {
  activeCategory = null;
  maxPrice = 50000;
  minRating = 0;
  sortMode = 'default';
  searchTerm = '';

  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  if (priceRange) priceRange.value = 50000;
  if (priceValue) priceValue.textContent = '৳50,000';

  document.querySelectorAll('input[name="rating"]').forEach(r => r.checked = r.value === '0');
  const sortSel = document.getElementById('sortSelect');
  if (sortSel) sortSel.value = 'default';

  document.querySelectorAll('.filter-cat-btn').forEach((b, i) => b.classList.toggle('active', i === 0));

  renderAllProducts();
}

/* ======================================================
   14. SEARCH
   ====================================================== */

function initSearch() {
  const input   = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  const btn     = document.getElementById('searchBtn');

  if (!input) return;

  let debounce;

  input.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      const term = input.value.trim().toLowerCase();
      if (!term) { results.classList.remove('active'); return; }

      const matches = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
      ).slice(0, 6);

      if (matches.length === 0) {
        results.innerHTML = '<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:13px;">No products found</div>';
      } else {
        results.innerHTML = matches.map(p => `
          <div class="search-result-item" onclick="openModal(${p.id});closeSearch()">
            <div class="search-result-icon">${p.icon}</div>
            <div>
              <div class="search-result-name">${p.name}</div>
              <div class="search-result-price">৳${p.price.toLocaleString()}</div>
            </div>
          </div>
        `).join('');
      }
      results.classList.add('active');
    }, 220);
  });

  btn.addEventListener('click', () => {
    searchTerm = input.value.trim();
    if (searchTerm) {
      closeSearch();
      navigate('products');
      renderAllProducts();
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      searchTerm = input.value.trim();
      closeSearch();
      navigate('products');
      renderAllProducts();
    }
    if (e.key === 'Escape') closeSearch();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search')) closeSearch();
  });
}

function closeSearch() {
  const results = document.getElementById('searchResults');
  if (results) results.classList.remove('active');
}

/* ======================================================
   15. PRODUCT MODAL
   ====================================================== */

function openModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal   = document.getElementById('productModal');
  const body    = document.getElementById('modalBody');
  const overlay = document.getElementById('modalOverlay');
  const closeBtn= document.getElementById('modalClose');

  const stars = buildStars(product.rating);
  const specsHTML = Object.entries(product.specs)
    .map(([k, v]) => `<div class="modal-spec-row"><span class="modal-spec-key">${k}</span><span class="modal-spec-val">${v}</span></div>`)
    .join('');
  const oldPriceHTML = product.oldPrice
    ? `<span class="modal-product-old-price">৳${product.oldPrice.toLocaleString()}</span>` : '';

  body.innerHTML = `
    <div class="modal-product-layout">
      <div class="modal-product-image">${product.icon}</div>
      <div class="modal-product-info">
        <span class="modal-cat-badge">${product.category}</span>
        <h2 class="modal-product-name" id="modalTitle">${product.name}</h2>
        <div class="modal-stars">${stars}<span class="modal-star-count">${product.rating} (${product.reviews} reviews)</span></div>
        <div class="modal-product-price">৳${product.price.toLocaleString()} ${oldPriceHTML}</div>
        <p class="modal-desc">${product.desc}</p>
        <div class="modal-specs">
          <h4>Specifications</h4>
          ${specsHTML}
        </div>
        <div class="modal-add-btn">
          <button class="btn-primary" onclick="addToCart(${product.id});closeModal()">Add to Cart</button>
          <button class="btn-ghost" onclick="showToast('Added to wishlist!','info')">♡ Wishlist</button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  const close = () => closeModal();
  overlay.addEventListener('click', close, { once: true });
  closeBtn.addEventListener('click', close, { once: true });
}

function closeModal() {
  const modal = document.getElementById('productModal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeCartSidebar();
  }
});

/* ======================================================
   16. CART
   ====================================================== */

function initCart() {
  const cartBtn   = document.getElementById('cartBtn');
  const closeCart = document.getElementById('closeCart');
  const overlay   = document.getElementById('cartOverlay');

  cartBtn.addEventListener('click', openCartSidebar);
  closeCart.addEventListener('click', closeCartSidebar);
  overlay.addEventListener('click', closeCartSidebar);
}

function openCartSidebar() {
  document.getElementById('cartSidebar').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.body.style.overflow = '';
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveCart();
  updateCartUI();
  renderCartItems();
  showToast(`"${product.name.substring(0, 30)}..." added to cart`, 'success');
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart();
  updateCartUI();
  renderCartItems();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  showToast('Cart cleared', 'info');
}

function saveCart() {
  localStorage.setItem('em_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent        = total;
  document.getElementById('cartBadgeSidebar').textContent = total;
}

function renderCartItems() {
  const list   = document.getElementById('cartItemsList');
  const empty  = document.getElementById('cartEmpty');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    list.innerHTML = '';
    list.appendChild(empty);
    empty.style.display = 'flex';
    footer.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  footer.style.display = 'block';

  let subtotal = 0;

  list.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return '';
    const lineTotal = product.price * item.qty;
    subtotal += lineTotal;

    return `
      <div class="cart-item">
        <div class="cart-item-icon">${product.icon}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">৳${lineTotal.toLocaleString()}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQty(${product.id},-1)" aria-label="Decrease quantity">−</button>
            <span class="qty-display">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${product.id},1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${product.id})" aria-label="Remove item">✕</button>
      </div>
    `;
  }).join('');

  document.getElementById('cartSubtotal').textContent = '৳' + subtotal.toLocaleString();
  document.getElementById('cartTotal').textContent    = '৳' + subtotal.toLocaleString();
}

/* ======================================================
   17. TOAST NOTIFICATIONS
   ====================================================== */

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = { success: '✓', error: '✗', info: 'ℹ' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

/* ======================================================
   18. FORM HANDLERS
   ====================================================== */

function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast(`Subscribed! Welcome to ElectroMart updates.`, 'success');
  input.value = '';
}

function handleContact(e) {
  e.preventDefault();
  showToast('Message sent! We\'ll get back to you within 2 hours.', 'success');
  e.target.reset();
}

/* ======================================================
   19. REVEAL ANIMATIONS (Intersection Observer)
   ====================================================== */

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal:not(.visible)');

  if (!('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/* ======================================================
   20. MISC HELPERS
   ====================================================== */

// Expose navigate globally so onclick="navigate(...)" works in HTML
window.navigate         = navigate;
window.scrollToSection  = scrollToSection;
window.filterAndGo      = filterAndGo;
window.openModal        = openModal;
window.closeModal       = closeModal;
window.addToCart        = addToCart;
window.updateQty        = updateQty;
window.removeFromCart   = removeFromCart;
window.clearCart        = clearCart;
window.resetFilters     = resetFilters;
window.setCatFilter     = setCatFilter;
window.showToast        = showToast;
window.handleNewsletter = handleNewsletter;
window.handleContact    = handleContact;
window.closeSearch      = closeSearch;
window.openCartSidebar  = openCartSidebar;
window.closeCartSidebar = closeCartSidebar;