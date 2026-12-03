/* =========================================================
   Popular_Outfits — Shared Application Logic
   Cart, wishlist, search, header, toasts
   ========================================================= */

const CART_KEY = 'po_cart_v1';
const WISH_KEY = 'po_wish_v1';

/* ---------- Storage helpers ---------- */
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/* ---------- Money ---------- */
function money(n) {
  return '$' + Number(n).toFixed(2);
}

/* ---------- Cart ---------- */
function getCart() {
  return readJSON(CART_KEY, []);
}
function setCart(cart) {
  writeJSON(CART_KEY, cart);
  refreshBadges();
}
function cartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}
function cartSubtotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}
function addToCart(product, size, color, qty) {
  qty = qty || 1;
  const cart = getCart();
  const key = product.id + '|' + size + '|' + color;
  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key: key,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      color: color,
      qty: qty
    });
  }
  setCart(cart);
  toast(product.name + ' added to cart');
}
function updateCartQty(key, delta) {
  const cart = getCart();
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty < 1) item.qty = 1;
  setCart(cart);
}
function removeCartItem(key) {
  setCart(getCart().filter(i => i.key !== key));
  toast('Item removed');
}

/* ---------- Wishlist ---------- */
function getWishlist() {
  return readJSON(WISH_KEY, []);
}
function setWishlist(list) {
  writeJSON(WISH_KEY, list);
  refreshBadges();
}
function toggleWishlist(id) {
  const list = getWishlist();
  const index = list.indexOf(id);
  if (index > -1) {
    list.splice(index, 1);
    toast('Removed from wishlist');
  } else {
    list.push(id);
    toast('Saved to wishlist');
  }
  setWishlist(list);
  return list.indexOf(id) > -1;
}

/* ---------- Badges ---------- */
function refreshBadges() {
  const cartEl = document.getElementById('cartCount');
  const wishEl = document.getElementById('wishCount');
  if (cartEl) cartEl.textContent = cartCount();
  if (wishEl) wishEl.textContent = getWishlist().length;
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(message) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- Icons (inline SVG strings) ---------- */
const ICON = {
  heart: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg>',
  heartFilled: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg>',
  star: '★'
};

/* ---------- Product card renderer ---------- */
function productCardHTML(product) {
  const wishlist = getWishlist();
  const isWished = wishlist.indexOf(product.id) > -1;
  const hasSale = product.originalPrice && product.originalPrice > product.price;
  const defaultSize = product.sizes[1] || product.sizes[0];
  const defaultColor = product.colors[0].name;

  return `
    <article class="product-card reveal">
      <div class="card-media">
        <a href="product.html?id=${product.id}" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
        <span class="tag ${hasSale ? 'tag-sale' : ''}">${hasSale ? 'Sale' : product.subCategory}</span>
        <button class="wish-toggle ${isWished ? 'active' : ''}"
                data-wish="${product.id}" aria-label="Save to wishlist">
          ${isWished ? ICON.heartFilled : ICON.heart}
        </button>
      </div>
      <div class="card-body">
        <span class="card-cat">${product.category}</span>
        <h3 class="card-title">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <p class="card-desc">${product.shortDescription}</p>
        <div class="card-foot">
          <span class="price">${money(product.price)}${hasSale ? `<s>${money(product.originalPrice)}</s>` : ''}</span>
          <span class="rating"><b>${ICON.star}</b> ${product.rating}</span>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary btn-sm btn-block add-btn"
                  data-id="${product.id}" data-size="${defaultSize}" data-color="${defaultColor}">
            Add to Cart
          </button>
          <a class="btn btn-outline btn-sm" href="product.html?id=${product.id}">Details</a>
        </div>
      </div>
    </article>
  `;
}

/* ---------- Grid renderer ---------- */
function renderProductGrid(container, products) {
  container.innerHTML = products.map(productCardHTML).join('');
  bindCardEvents(container);
  observeReveals();
}

/* ---------- Card events ---------- */
function bindCardEvents(scope) {
  scope.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;
      if (product.stock < 1) {
        toast('This product is out of stock');
        return;
      }
      addToCart(product, btn.dataset.size, btn.dataset.color, 1);
    });
  });

  scope.querySelectorAll('[data-wish]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.wish);
      const active = toggleWishlist(id);
      btn.classList.toggle('active', active);
      btn.innerHTML = active ? ICON.heartFilled : ICON.heart;
    });
  });
}

/* ---------- Header behaviour ---------- */
function initHeader() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  const searchForm = document.getElementById('headerSearch');
  const searchInput = document.getElementById('headerSearchInput');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      const term = searchInput.value.trim();
      window.location.href = 'shop.html' + (term ? '?q=' + encodeURIComponent(term) : '');
    });
  }

  const wishBtn = document.getElementById('wishBtn');
  if (wishBtn) {
    wishBtn.addEventListener('click', e => {
      e.preventDefault();
      const items = getWishlist();
      toast(items.length ? items.length + ' item(s) in your wishlist' : 'Your wishlist is empty');
    });
  }
}

/* ---------- Reveal on scroll ---------- */
let revealObserver;
function observeReveals() {
  const targets = document.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  targets.forEach(el => revealObserver.observe(el));
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  refreshBadges();
  observeReveals();
});