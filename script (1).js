/* ============================================
   STYLEAURA — Main JavaScript
   All functionality: Cart, Wishlist, Products,
   Cursor, Dark Mode, Filters, Search, etc.
   ============================================ */

'use strict';

// ============================================================
// DATA — Products Array
// ============================================================
const products = [
  // WOMEN
  { id: 1,  name: "Floral Maxi Dress",        brand: "Zara",      category: "women",      price: 1899, originalPrice: 2999, discount: 37, rating: 4.5, reviews: 128, emoji: "👗", badge: "sale",     isNew: false, desc: "Elegant floral maxi dress perfect for summer outings. Made with breathable cotton blend fabric with a flattering silhouette." },
  { id: 2,  name: "Silk Kurta Set",            brand: "Fabindia",  category: "women",      price: 2499, originalPrice: 3500, discount: 29, rating: 4.7, reviews: 89,  emoji: "🥻", badge: "trending",  isNew: false, desc: "Luxurious silk kurta with matching palazzo. Intricate embroidery work on the neckline and cuffs." },
  { id: 3,  name: "Party Bodycon Dress",       brand: "H&M",       category: "women",      price: 1299, originalPrice: 1999, discount: 35, rating: 4.3, reviews: 210, emoji: "👘", badge: "sale",     isNew: false, desc: "Chic bodycon dress that hugs your curves. Perfect for parties, date nights, and special occasions." },
  { id: 4,  name: "Crop Top & Jeans Set",      brand: "Levi's",    category: "women",      price: 1599, originalPrice: 2200, discount: 27, rating: 4.4, reviews: 155, emoji: "👚", badge: null,       isNew: true,  desc: "Trendy crop top paired with high-waist straight-leg jeans. A timeless casual combo." },
  { id: 5,  name: "Anarkali Suit",             brand: "Biba",      category: "women",      price: 3299, originalPrice: 4500, discount: 27, rating: 4.8, reviews: 67,  emoji: "🪆", badge: "new",      isNew: true,  desc: "Stunning Anarkali suit with rich embroidery. Ideal for festive occasions and family gatherings." },
  { id: 6,  name: "Denim Jacket",              brand: "Levis",     category: "women",      price: 2199, originalPrice: 2999, discount: 27, rating: 4.2, reviews: 93,  emoji: "🧥", badge: null,       isNew: false, desc: "Classic denim jacket with a modern slim fit. A wardrobe staple for every season." },

  // MEN
  { id: 7,  name: "Slim Fit Chinos",           brand: "Arrow",     category: "men",        price: 1499, originalPrice: 2200, discount: 32, rating: 4.4, reviews: 180, emoji: "👖", badge: "sale",     isNew: false, desc: "Slim-fit cotton chinos with stretch fabric. Versatile for both casual and semi-formal looks." },
  { id: 8,  name: "Linen Shirt",               brand: "Peter England", category: "men",    price: 999,  originalPrice: 1499, discount: 33, rating: 4.3, reviews: 142, emoji: "👔", badge: null,       isNew: false, desc: "Breathable linen shirt perfect for summer. Features a classic collar and button-down front." },
  { id: 9,  name: "Jogger Set",                brand: "Nike",      category: "men",        price: 2499, originalPrice: 3500, discount: 29, rating: 4.6, reviews: 230, emoji: "🩲", badge: "trending", isNew: false, desc: "Premium cotton jogger set with moisture-wicking technology. Perfect for workouts or lounging." },
  { id: 10, name: "Formal Blazer",             brand: "Raymond",   category: "men",        price: 4999, originalPrice: 7000, discount: 29, rating: 4.7, reviews: 55,  emoji: "🥼", badge: "new",      isNew: true,  desc: "Sophisticated formal blazer with a tailored fit. Elevates any outfit for business or events." },
  { id: 11, name: "Polo T-Shirt",              brand: "Lacoste",   category: "men",        price: 1799, originalPrice: 2500, discount: 28, rating: 4.5, reviews: 310, emoji: "👕", badge: null,       isNew: false, desc: "Classic Lacoste polo with iconic crocodile emblem. Made from premium piqué cotton." },

  // KIDS
  { id: 12, name: "Rainbow Frock",             brand: "KidsZone",  category: "kids",       price: 699,  originalPrice: 999,  discount: 30, rating: 4.6, reviews: 88,  emoji: "🌈", badge: "new",      isNew: true,  desc: "Bright and cheerful rainbow frock for little girls. Soft, comfortable, machine washable fabric." },
  { id: 13, name: "Dino Print T-Shirt",        brand: "Mothercare",category: "kids",       price: 499,  originalPrice: 699,  discount: 29, rating: 4.4, reviews: 120, emoji: "🦕", badge: null,       isNew: false, desc: "Fun dinosaur print t-shirt that kids absolutely love. 100% cotton, super soft." },
  { id: 14, name: "Ethnic Sherwani Set",        brand: "Manyavar",  category: "kids",       price: 1499, originalPrice: 2200, discount: 32, rating: 4.8, reviews: 45,  emoji: "🎎", badge: "trending", isNew: false, desc: "Adorable miniature sherwani set for festivals and functions. Complete with kurta and dhoti." },

  // ACCESSORIES
  { id: 15, name: "Leather Tote Bag",          brand: "Coach",     category: "accessories",price: 2999, originalPrice: 4500, discount: 33, rating: 4.7, reviews: 75,  emoji: "👜", badge: "sale",     isNew: false, desc: "Genuine leather tote with spacious interior. Features multiple pockets and a detachable shoulder strap." },
  { id: 16, name: "Rose Gold Watch",           brand: "Fossil",    category: "accessories",price: 3499, originalPrice: 4999, discount: 30, rating: 4.6, reviews: 140, emoji: "⌚", badge: "trending", isNew: false, desc: "Elegant rose gold watch with mesh strap. Water resistant with mineral crystal glass." },
  { id: 17, name: "Pearl Necklace Set",        brand: "Tanishq",   category: "accessories",price: 1899, originalPrice: 2500, discount: 24, rating: 4.9, reviews: 62,  emoji: "📿", badge: "new",      isNew: true,  desc: "Delicate freshwater pearl necklace with matching earrings. Perfect for weddings and special occasions." },
  { id: 18, name: "Sunglasses",                brand: "Ray-Ban",   category: "accessories",price: 2199, originalPrice: 3000, discount: 27, rating: 4.5, reviews: 198, emoji: "🕶️", badge: null,       isNew: false, desc: "Classic aviator sunglasses with UV400 protection. Lightweight metal frame with polarized lenses." },
  { id: 19, name: "Crossbody Bag",             brand: "Michael Kors", category: "accessories", price: 1799, originalPrice: 2800, discount: 36, rating: 4.4, reviews: 85, emoji: "👝", badge: "sale",  isNew: false, desc: "Chic crossbody bag with gold-tone hardware. Fits phone, wallet, and essentials perfectly." },

  // MAKEUP
  { id: 20, name: "Matte Lipstick",            brand: "MAC",       category: "makeup",     price: 899,  originalPrice: 1200, discount: 25, rating: 4.8, reviews: 450, emoji: "💄", badge: "trending", isNew: false, desc: "Long-lasting matte lipstick with intense color payoff. Available in 20 shades. Hydrating formula." },
  { id: 21, name: "Foundation Serum",          brand: "Nykaa",     category: "makeup",     price: 799,  originalPrice: 1100, discount: 27, rating: 4.5, reviews: 320, emoji: "🧴", badge: "sale",     isNew: false, desc: "Lightweight serum foundation with SPF 30. Buildable coverage with a natural finish. 24-hour wear." },
  { id: 22, name: "Eyeshadow Palette",         brand: "Urban Decay", category: "makeup",   price: 1499, originalPrice: 2200, discount: 32, rating: 4.7, reviews: 280, emoji: "🎨", badge: "new",      isNew: true,  desc: "12-shade eyeshadow palette with both matte and shimmer finishes. Highly pigmented, blendable formula." },
  { id: 23, name: "Vitamin C Serum",           brand: "Dot & Key", category: "makeup",     price: 649,  originalPrice: 899,  discount: 28, rating: 4.6, reviews: 510, emoji: "✨", badge: "trending", isNew: false, desc: "Brightening Vitamin C serum with hyaluronic acid. Reduces dark spots, boosts glow, firms skin." },
  { id: 24, name: "SPF 50 Sunscreen",          brand: "Minimalist", category: "makeup",    price: 549,  originalPrice: 799,  discount: 31, rating: 4.4, reviews: 620, emoji: "☀️", badge: null,       isNew: false, desc: "Lightweight mineral sunscreen with SPF 50 PA++++. Non-greasy, reef-safe formula suitable for all skin types." },
  { id: 25, name: "Blush Palette",             brand: "Charlotte T.", category: "makeup",  price: 1299, originalPrice: 1899, discount: 32, rating: 4.9, reviews: 175, emoji: "🌸", badge: "new",      isNew: true,  desc: "Multi-shade blush palette with contour and highlight. Silky texture for a natural flush of color." },
  { id: 26, name: "Mascara",                   brand: "Maybelline", category: "makeup",    price: 499,  originalPrice: 699,  discount: 29, rating: 4.6, reviews: 780, emoji: "🖤", badge: null,       isNew: false, desc: "Volumizing and lengthening mascara with fiber brush. Buildable, smudge-proof, easy to remove." },
];

// ============================================================
// STATE
// ============================================================
let cart = JSON.parse(localStorage.getItem('sa_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('sa_wishlist') || '[]');
let currentPage = 'home';
let currentFilters = { cat: 'all', price: 5000, rating: 0, sort: 'default' };
let heroSlideIndex = 0;
let heroInterval = null;
let selectedSize = 'M';
let selectedQty = 1;

// ============================================================
// CURSOR
// ============================================================
const cursorBall = document.getElementById('cursor-ball');
const cursorTrail = document.getElementById('cursor-trail');
let trailX = 0, trailY = 0;
let ballX = 0, ballY = 0;

document.addEventListener('mousemove', (e) => {
  ballX = e.clientX;
  ballY = e.clientY;
  cursorBall.style.left = ballX + 'px';
  cursorBall.style.top = ballY + 'px';
});

function animateTrail() {
  trailX += (ballX - trailX) * 0.12;
  trailY += (ballY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

// Cursor pulse on click
document.addEventListener('click', (e) => {
  const ripple = document.createElement('div');
  ripple.classList.add('ripple');
  ripple.style.cssText = `
    left: ${e.clientX - 20}px;
    top: ${e.clientY - 20}px;
    width: 40px; height: 40px;
    position: fixed; z-index: 99997; pointer-events: none;
  `;
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// ============================================================
// NAVBAR SCROLL
// ============================================================
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================================================
// PAGES
// ============================================================
function showPage(name) {
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    currentPage = name;

    // Page-specific init
    if (name === 'home') initHome();
    if (name === 'products') initProducts();
    if (name === 'cart') renderCart();
    if (name === 'checkout') renderCheckout();
    if (name === 'wishlist') renderWishlist();
  }
}

// ============================================================
// HERO SLIDER
// ============================================================
function initHome() {
  renderFeatured();
  startHeroSlider();
}

function startHeroSlider() {
  if (heroInterval) clearInterval(heroInterval);
  heroInterval = setInterval(() => {
    nextSlide();
  }, 5000);
}

function goToSlide(n) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  heroSlideIndex = n;
  if (slides[n]) slides[n].classList.add('active');
  if (dots[n]) dots[n].classList.add('active');
  startHeroSlider();
}

function nextSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  heroSlideIndex = (heroSlideIndex + 1) % slides.length;
  goToSlide(heroSlideIndex);
}

function prevSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  heroSlideIndex = (heroSlideIndex - 1 + slides.length) % slides.length;
  goToSlide(heroSlideIndex);
}

// ============================================================
// RENDER PRODUCT CARD
// ============================================================
function renderProductCard(product, container) {
  const isWished = wishlist.includes(product.id);
  const card = document.createElement('div');
  card.classList.add('product-card');
  card.innerHTML = `
    <div class="product-img-wrap" onclick="openDetail(${product.id})">
      <div class="product-img-emoji">${product.emoji}</div>
      ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
      <div class="product-actions">
        <button class="product-action-btn ${isWished ? 'wished' : ''}" 
          onclick="event.stopPropagation(); toggleWishlist(${product.id}, this)" 
          title="Wishlist">
          <i class="fas fa-heart"></i>
        </button>
        <button class="product-action-btn" 
          onclick="event.stopPropagation(); openDetail(${product.id})" 
          title="Quick View">
          <i class="fas fa-eye"></i>
        </button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-brand">${product.brand}</div>
      <div class="product-name">${product.name}</div>
      <div class="product-rating">
        <span class="stars">${renderStars(product.rating)}</span>
        <span class="rating-count">(${product.reviews})</span>
      </div>
      <div class="product-price-row">
        <span class="price">₹${product.price.toLocaleString()}</span>
        ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toLocaleString()}</span>` : ''}
        ${product.discount ? `<span class="discount-tag">${product.discount}% off</span>` : ''}
      </div>
      <button class="product-add-btn" onclick="addToCart(${product.id})">
        <i class="fas fa-shopping-bag"></i> Add to Bag
      </button>
    </div>
  `;
  container.appendChild(card);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ============================================================
// FEATURED PRODUCTS
// ============================================================
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  grid.innerHTML = '';
  // Show 8 featured products
  const featured = products.filter(p => p.badge || p.rating >= 4.6).slice(0, 8);
  featured.forEach(p => renderProductCard(p, grid));
}

// ============================================================
// PRODUCTS PAGE
// ============================================================
function initProducts(cat = null) {
  if (cat) {
    currentFilters.cat = cat;
    // Update radio buttons
    const radios = document.querySelectorAll('input[name="cat"]');
    radios.forEach(r => { if (r.value === cat) r.checked = true; });
    // Breadcrumb
    const bc = document.getElementById('breadcrumbCat');
    if (bc) bc.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
  }
  applyFilters();
}

function applyFilters() {
  const catEl = document.querySelector('input[name="cat"]:checked');
  const ratingEl = document.querySelector('input[name="rating"]:checked');
  const sortEl = document.getElementById('sortBy');
  const priceEl = document.getElementById('priceRange');

  currentFilters.cat = catEl ? catEl.value : 'all';
  currentFilters.rating = ratingEl ? parseFloat(ratingEl.value) : 0;
  currentFilters.sort = sortEl ? sortEl.value : 'default';
  currentFilters.price = priceEl ? parseFloat(priceEl.value) : 5000;

  let filtered = products.filter(p => {
    const catMatch = currentFilters.cat === 'all' || p.category === currentFilters.cat;
    const priceMatch = p.price <= currentFilters.price;
    const ratingMatch = p.rating >= currentFilters.rating;
    return catMatch && priceMatch && ratingMatch;
  });

  // Sort
  if (currentFilters.sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
  else if (currentFilters.sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
  else if (currentFilters.sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  else if (currentFilters.sort === 'new') filtered.sort((a, b) => b.isNew - a.isNew);

  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('productCount');
  if (!grid) return;

  grid.innerHTML = '';
  if (countEl) countEl.textContent = `${filtered.length} products`;

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="text-align:center;padding:60px;color:var(--text3);grid-column:1/-1"><div style="font-size:3rem;margin-bottom:12px">🔍</div><h3>No products found</h3><p>Try adjusting your filters</p></div>';
    return;
  }

  filtered.forEach(p => renderProductCard(p, grid));

  // Update breadcrumb
  const bc = document.getElementById('breadcrumbCat');
  if (bc) bc.textContent = currentFilters.cat === 'all' ? 'All Products' : currentFilters.cat.charAt(0).toUpperCase() + currentFilters.cat.slice(1);
}

function updatePrice(val) {
  document.getElementById('priceVal').textContent = parseInt(val).toLocaleString();
  applyFilters();
}

function clearFilters() {
  currentFilters = { cat: 'all', price: 5000, rating: 0, sort: 'default' };
  document.querySelectorAll('input[name="cat"]')[0].checked = true;
  document.querySelectorAll('input[name="rating"]')[0].checked = true;
  const sortEl = document.getElementById('sortBy');
  if (sortEl) sortEl.value = 'default';
  const priceEl = document.getElementById('priceRange');
  if (priceEl) priceEl.value = 5000;
  document.getElementById('priceVal').textContent = '5000';
  applyFilters();
}

function filterByCategory(cat) {
  showPage('products');
  setTimeout(() => initProducts(cat), 50);
}

function toggleFilterSidebar() {
  document.getElementById('filterSidebar').classList.toggle('open');
}

// ============================================================
// PRODUCT DETAIL
// ============================================================
function openDetail(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  showPage('detail');
  selectedQty = 1;
  selectedSize = 'M';

  const isWished = wishlist.includes(product.id);

  const container = document.getElementById('detailContent');
  container.innerHTML = `
    <div class="detail-imgs">
      <div class="detail-main-img" id="mainImg">${product.emoji}</div>
      <div class="detail-thumb-row">
        ${[product.emoji, product.emoji, product.emoji, product.emoji].map((e, i) => `
          <div class="detail-thumb ${i===0?'active':''}" onclick="switchThumb(this, '${e}')">${e}</div>
        `).join('')}
      </div>
    </div>
    <div class="detail-info">
      <div class="detail-brand">${product.brand}</div>
      <h1 class="detail-name">${product.name}</h1>
      <div class="detail-rating">
        <span class="stars">${renderStars(product.rating)}</span>
        <span class="rating-count" style="color:var(--text2)">${product.rating} · ${product.reviews} reviews</span>
      </div>
      <div class="detail-price-row">
        <span class="detail-price">₹${product.price.toLocaleString()}</span>
        ${product.originalPrice ? `<span class="detail-price-original">₹${product.originalPrice.toLocaleString()}</span>` : ''}
        ${product.discount ? `<span class="detail-discount">${product.discount}% OFF</span>` : ''}
      </div>
      <p class="detail-desc">${product.desc}</p>

      ${['women','men','kids'].includes(product.category) ? `
      <div class="detail-size-section">
        <h4>Select Size</h4>
        <div class="size-options" id="sizeOptions">
          ${['XS','S','M','L','XL','XXL'].map(s => `
            <button class="size-btn ${s==='M'?'selected':''}" onclick="selectSize('${s}', this)">${s}</button>
          `).join('')}
        </div>
      </div>` : ''}

      <div class="detail-color-section">
        <h4>Color</h4>
        <div class="color-options">
          ${['#ff6b9d','#1a1a1a','#f5f5f5','#c44d7e','#667eea','#38a169'].map((c,i) => `
            <div class="color-dot ${i===0?'selected':''}" 
              style="background:${c}" 
              onclick="selectColor(this)"></div>
          `).join('')}
        </div>
      </div>

      <div class="detail-qty-row">
        <span style="font-size:0.85rem;font-weight:600;color:var(--text2);text-transform:uppercase;letter-spacing:.08em">Quantity</span>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(-1)">−</button>
          <span class="qty-val" id="qtyVal">1</span>
          <button class="qty-btn" onclick="changeQty(1)">+</button>
        </div>
      </div>

      <div class="detail-cta">
        <button class="btn-primary" onclick="addToCart(${product.id}, true)">
          <i class="fas fa-shopping-bag"></i> Add to Bag
        </button>
        <button class="wishlist-btn ${isWished?'wished':''}" id="detailWishBtn" onclick="toggleWishlist(${product.id}, this)">
          <i class="fas fa-heart"></i>
        </button>
      </div>

      <div style="margin-top:24px;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;gap:10px;font-size:0.85rem;color:var(--text2)">
          <i class="fas fa-truck" style="color:var(--pink)"></i> Free delivery on orders above ₹999
        </div>
        <div style="display:flex;align-items:center;gap:10px;font-size:0.85rem;color:var(--text2)">
          <i class="fas fa-undo" style="color:var(--pink)"></i> Easy 30-day returns
        </div>
        <div style="display:flex;align-items:center;gap:10px;font-size:0.85rem;color:var(--text2)">
          <i class="fas fa-shield-alt" style="color:var(--pink)"></i> Authentic products guaranteed
        </div>
      </div>
    </div>
  `;

  // Related products
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const relGrid = document.getElementById('relatedGrid');
  if (relGrid) {
    relGrid.innerHTML = '';
    related.forEach(p => renderProductCard(p, relGrid));
  }
}

function switchThumb(el, emoji) {
  document.querySelectorAll('.detail-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const main = document.getElementById('mainImg');
  if (main) {
    main.style.transform = 'scale(0.9)';
    main.innerHTML = emoji;
    setTimeout(() => { main.style.transform = 'scale(1)'; }, 150);
    main.style.transition = 'transform 0.2s';
  }
}

function selectSize(size, el) {
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

function selectColor(el) {
  document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('selected'));
  el.classList.add('selected');
}

function changeQty(delta) {
  selectedQty = Math.max(1, Math.min(10, selectedQty + delta));
  const el = document.getElementById('qtyVal');
  if (el) el.textContent = selectedQty;
}

// ============================================================
// CART
// ============================================================
function addToCart(productId, fromDetail = false) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const qty = fromDetail ? selectedQty : 1;
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 10);
  } else {
    cart.push({ id: productId, qty });
  }

  saveCart();
  updateBadges();
  showToast(`🛍️ ${product.name} added to bag!`);

  // Animate badge
  const badge = document.getElementById('cartBadge');
  badge.style.transform = 'scale(1.5)';
  setTimeout(() => badge.style.transform = 'scale(1)', 200);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateBadges();
  renderCart();
  showToast('Item removed from bag');
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, Math.min(10, item.qty + delta));
  if (item.qty === 0) removeFromCart(productId);
  else {
    saveCart();
    renderCart();
  }
}

function saveCart() {
  localStorage.setItem('sa_cart', JSON.stringify(cart));
}

function renderCart() {
  const itemsContainer = document.getElementById('cartItems');
  const summaryContainer = document.getElementById('cartSummary');
  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛍️</div>
        <h3>Your bag is empty</h3>
        <p>Discover amazing fashion and beauty products</p>
        <button class="btn-primary" onclick="showPage('products')">Start Shopping</button>
      </div>
    `;
    if (summaryContainer) summaryContainer.innerHTML = '';
    return;
  }

  // Items
  itemsContainer.innerHTML = '';
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <div class="cart-item-img">${product.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-brand">${product.brand}</div>
        <div class="cart-item-name">${product.name}</div>
        <div class="cart-item-meta">Category: ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
        <div class="cart-item-qty">
          <button onclick="updateCartQty(${product.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty(${product.id}, 1)">+</button>
        </div>
      </div>
      <div class="cart-item-price">
        <strong>₹${(product.price * item.qty).toLocaleString()}</strong>
        ${item.qty > 1 ? `<small style="color:var(--text3)">₹${product.price.toLocaleString()} each</small>` : ''}
        <button class="remove-btn" onclick="removeFromCart(${product.id})">
          <i class="fas fa-trash-alt"></i> Remove
        </button>
      </div>
    `;
    itemsContainer.appendChild(div);
  });

  // Summary
  const subtotal = cart.reduce((sum, item) => {
    const p = products.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const savings = cart.reduce((sum, item) => {
    const p = products.find(pr => pr.id === item.id);
    return sum + (p && p.originalPrice ? (p.originalPrice - p.price) * item.qty : 0);
  }, 0);
  const delivery = subtotal >= 999 ? 0 : 49;
  const total = subtotal + delivery;

  summaryContainer.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal (${cart.reduce((s,i)=>s+i.qty,0)} items)</span><strong>₹${subtotal.toLocaleString()}</strong></div>
    ${savings > 0 ? `<div class="summary-row" style="color:#38a169"><span>Total Savings</span><strong>−₹${savings.toLocaleString()}</strong></div>` : ''}
    <div class="summary-row"><span>Delivery</span><strong>${delivery === 0 ? '<span style="color:#38a169">FREE</span>' : '₹'+delivery}</strong></div>
    <div class="summary-row total"><span>Total</span><strong>₹${total.toLocaleString()}</strong></div>
    <div class="coupon-input-row">
      <input type="text" placeholder="Enter coupon code" id="couponInput" />
      <button onclick="applyCoupon()">Apply</button>
    </div>
    <button class="btn-primary checkout-btn" onclick="showPage('checkout')">
      <i class="fas fa-lock"></i> Proceed to Checkout
    </button>
    <p style="text-align:center;font-size:0.78rem;color:var(--text3);margin-top:12px">
      <i class="fas fa-shield-alt" style="color:var(--pink)"></i> 100% Secure Checkout
    </p>
  `;
}

function applyCoupon() {
  const code = document.getElementById('couponInput')?.value.toUpperCase();
  if (code === 'STYLE10') {
    showToast('✅ Coupon applied! 10% discount added');
  } else if (code === 'FIRST') {
    showToast('✅ First order discount applied!');
  } else {
    showToast('❌ Invalid coupon code');
  }
}

// ============================================================
// CHECKOUT
// ============================================================
function renderCheckout() {
  const container = document.getElementById('checkoutSummary');
  if (!container || cart.length === 0) {
    if (container) container.innerHTML = '<p style="color:var(--text3);text-align:center;padding:40px 0">Your cart is empty</p>';
    return;
  }

  const subtotal = cart.reduce((sum, item) => {
    const p = products.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const delivery = subtotal >= 999 ? 0 : 49;
  const total = subtotal + delivery;

  let itemsHTML = cart.slice(0, 4).map(item => {
    const p = products.find(pr => pr.id === item.id);
    if (!p) return '';
    return `
      <div class="checkout-product-item">
        <div class="cp-img">${p.emoji}</div>
        <div class="cp-info">
          <p>${p.name}</p>
          <span>Qty: ${item.qty}</span>
        </div>
        <div class="cp-price">₹${(p.price * item.qty).toLocaleString()}</div>
      </div>
    `;
  }).join('');

  if (cart.length > 4) {
    itemsHTML += `<p style="font-size:0.8rem;color:var(--text3);padding:8px 0">+${cart.length - 4} more items</p>`;
  }

  container.innerHTML = `
    <h3>Order Summary</h3>
    ${itemsHTML}
    <div style="margin-top:16px">
      <div class="summary-row"><span>Subtotal</span><strong>₹${subtotal.toLocaleString()}</strong></div>
      <div class="summary-row"><span>Delivery</span><strong>${delivery === 0 ? '<span style="color:#38a169">FREE</span>' : '₹'+delivery}</strong></div>
      <div class="summary-row total"><span>Total Payable</span><strong>₹${total.toLocaleString()}</strong></div>
    </div>
  `;
}

function selectPayment(id) {
  document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('active-payment'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active-payment');
}

function placeOrder() {
  const firstName = document.getElementById('firstName')?.value;
  const address = document.getElementById('address')?.value;
  const phone = document.getElementById('phone')?.value;

  if (!firstName || !address || !phone) {
    showToast('⚠️ Please fill in all required fields');
    return;
  }

  if (cart.length === 0) {
    showToast('⚠️ Your cart is empty!');
    return;
  }

  // Generate order ID
  const orderId = 'SA' + Date.now().toString().slice(-8);
  document.getElementById('orderId').textContent = orderId;

  // Show success modal
  document.getElementById('orderModal').style.display = 'flex';

  // Clear cart
  cart = [];
  saveCart();
  updateBadges();
}

function closeOrderModal() {
  document.getElementById('orderModal').style.display = 'none';
  showPage('home');
}

// ============================================================
// WISHLIST
// ============================================================
function toggleWishlist(productId, btn) {
  const idx = wishlist.indexOf(productId);
  const product = products.find(p => p.id === productId);

  if (idx === -1) {
    wishlist.push(productId);
    btn.classList.add('wished');
    showToast(`💝 ${product?.name} added to wishlist!`);
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove('wished');
    showToast('Removed from wishlist');
  }

  localStorage.setItem('sa_wishlist', JSON.stringify(wishlist));
  updateBadges();

  // Update all wish buttons for this product
  document.querySelectorAll(`[onclick*="toggleWishlist(${productId}"]`).forEach(b => {
    if (wishlist.includes(productId)) b.classList.add('wished');
    else b.classList.remove('wished');
  });
}

function renderWishlist() {
  const grid = document.getElementById('wishlistGrid');
  const empty = document.getElementById('wishlistEmpty');
  if (!grid) return;

  grid.innerHTML = '';
  if (wishlist.length === 0) {
    grid.style.display = 'none';
    if (empty) empty.style.display = 'block';
    return;
  }

  grid.style.display = 'grid';
  if (empty) empty.style.display = 'none';

  wishlist.forEach(id => {
    const product = products.find(p => p.id === id);
    if (product) renderProductCard(product, grid);
  });
}

// ============================================================
// BADGES & COUNTS
// ============================================================
function updateBadges() {
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const wishlistCount = wishlist.length;

  const cartBadge = document.getElementById('cartBadge');
  const wishlistBadge = document.getElementById('wishlistBadge');

  if (cartBadge) cartBadge.textContent = cartCount;
  if (wishlistBadge) wishlistBadge.textContent = wishlistCount;
}

// ============================================================
// SEARCH
// ============================================================
function toggleSearch() {
  const wrapper = document.getElementById('searchWrapper');
  const input = document.getElementById('searchInput');
  wrapper.classList.toggle('open');
  if (wrapper.classList.contains('open')) {
    setTimeout(() => input.focus(), 100);
  } else {
    input.value = '';
    document.getElementById('searchDropdown').classList.remove('open');
  }
}

function liveSearch(query) {
  const dropdown = document.getElementById('searchDropdown');
  if (!query.trim()) {
    dropdown.classList.remove('open');
    return;
  }

  const results = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.brand.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6);

  if (results.length === 0) {
    dropdown.innerHTML = '<div style="padding:16px;text-align:center;color:var(--text3);font-size:0.85rem">No results found</div>';
    dropdown.classList.add('open');
    return;
  }

  dropdown.innerHTML = results.map(p => `
    <div class="search-result-item" onclick="openSearchResult(${p.id})">
      <div class="s-thumb">${p.emoji}</div>
      <div class="s-info">
        <strong>${p.name}</strong>
        <br><span>₹${p.price.toLocaleString()}</span>
      </div>
    </div>
  `).join('');
  dropdown.classList.add('open');
}

function openSearchResult(id) {
  document.getElementById('searchWrapper').classList.remove('open');
  document.getElementById('searchDropdown').classList.remove('open');
  document.getElementById('searchInput').value = '';
  openDetail(id);
}

// Close search on outside click
document.addEventListener('click', (e) => {
  const wrapper = document.getElementById('searchWrapper');
  if (wrapper && !wrapper.contains(e.target)) {
    wrapper.classList.remove('open');
    document.getElementById('searchDropdown').classList.remove('open');
  }
});

// ============================================================
// DARK MODE
// ============================================================
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');

  const icon = document.querySelector('#themeToggle i');
  if (icon) {
    icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
  }

  localStorage.setItem('sa_theme', isDark ? 'light' : 'dark');
}

// Load saved theme
const savedTheme = localStorage.getItem('sa_theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
  const icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ============================================================
// AUTH
// ============================================================
function switchAuth(tab) {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const loginTab = document.getElementById('loginTab');
  const signupTab = document.getElementById('signupTab');

  if (tab === 'login') {
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
    loginTab.classList.remove('active');
    signupTab.classList.add('active');
  }
}

function mockLogin() {
  showToast('✅ Welcome back! Logged in successfully');
  setTimeout(() => showPage('home'), 800);
}

function mockSignup() {
  showToast('🎉 Account created! Welcome to StyleAura!');
  setTimeout(() => showPage('home'), 800);
}

function togglePassword(id) {
  const input = document.getElementById(id);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

// ============================================================
// HAMBURGER MENU
// ============================================================
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ============================================================
// NEWSLETTER
// ============================================================
function subscribeNewsletter() {
  showToast('🎊 Subscribed! Exclusive deals are on their way!');
}

// ============================================================
// ICON MICRO-INTERACTIONS
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Add magnetic effect to icon buttons
  document.querySelectorAll('.icon-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.3;
      const dy = (e.clientY - cy) * 0.3;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  // Add icon bounce on nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', () => {
      link.style.transition = 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
  });
});

// ============================================================
// INTERSECTION OBSERVER — Animate on Scroll
// ============================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

function observeCards() {
  document.querySelectorAll('.product-card, .cat-card, .testi-card, .offer-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// Re-observe after DOM updates
const mutationObserver = new MutationObserver(() => {
  setTimeout(observeCards, 100);
});

mutationObserver.observe(document.body, { childList: true, subtree: true });

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  initHome();
  showPage('home');
});

// Handle back navigation
window.addEventListener('popstate', () => {
  showPage(currentPage);
});
