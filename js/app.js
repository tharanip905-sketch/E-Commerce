/* ==========================================================================
   SHOPORA — Main Application Controller
   Handles dynamic rendering, search, category filtering, quick view,
   navigation, animations, newsletter, and client care modals.
   ========================================================================== */

const catalogState = {
  activeCategory: "All",
  searchQuery: "",
  sortBy: "featured"
};

/**
 * Display an editorial toast notification.
 * @param {string} message
 */
function showNotification(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span>${message}</span>
    <button type="button" aria-label="Dismiss notification" style="color: #E9DFD1; font-size: 1.1rem; line-height: 1;">&times;</button>
  `;

  const dismiss = () => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 250);
  };

  toast.querySelector("button")?.addEventListener("click", dismiss);
  container.appendChild(toast);
  setTimeout(dismiss, 3200);
}

/**
 * Build reusable product card markup.
 * @param {object} product
 * @param {number|null} featuredIndex
 * @returns {string}
 */
function createProductCardHTML(product, featuredIndex = null) {
  const wishlisted = isInWishlist(product.id);
  const indexBadge =
    featuredIndex !== null
      ? `<span class="featured-index">${String(featuredIndex + 1).padStart(2, "0")}</span>`
      : "";

  const badgeClassMap = {
    NEW: "badge-new",
    BESTSELLER: "badge-bestseller",
    SALE: "badge-sale"
  };
  const badgeMarkup =
    product.badge && badgeClassMap[product.badge]
      ? `<span class="product-badge ${badgeClassMap[product.badge]}">${product.badge}</span>`
      : "";

  const imgClass = product.image.endsWith(".webp") ? "studio-blend" : "";

  const priceMarkup = product.originalPrice
    ? `<div class="price-stack">
         <span class="product-price">${formatINR(product.price)}</span>
         <span class="price-original">${formatINR(product.originalPrice)}</span>
       </div>`
    : `<div class="price-stack">
         <span class="product-price">${formatINR(product.price)}</span>
       </div>`;

  return `
    <article class="${featuredIndex !== null ? "featured-card" : "product-card"}" data-product-id="${product.id}">
      <div class="product-media" data-action="quick-view" data-id="${product.id}">
        ${indexBadge}
        ${badgeMarkup}
        <img
          src="${product.image}"
          alt="${product.name}"
          class="${imgClass}"
          loading="lazy"
          onerror="this.src='assets/images/prod-amber-cuff.jpg'"
        />
        <button
          type="button"
          class="wishlist-card-btn ${wishlisted ? "active" : ""}"
          data-action="toggle-wishlist"
          data-wishlist-id="${product.id}"
          data-id="${product.id}"
          aria-pressed="${wishlisted}"
          aria-label="${wishlisted ? "Remove from wishlist" : "Add to wishlist"}"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 20.4s-7.5-4.7-9.4-9.2C1.2 7.9 3.4 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.8 1.5-1.7 3.2-2.8 5.2-2.8 3.4 0 5.6 3.4 4.2 6.7-1.9 4.5-9.4 9.2-9.4 9.2z" />
          </svg>
        </button>

        <div class="product-overlay-actions">
          <button
            type="button"
            class="quick-view-trigger"
            data-action="quick-view"
            data-id="${product.id}"
          >
            Quick View
          </button>
        </div>
      </div>

      <div class="product-info">
        <div class="product-meta-top">
          <span class="product-category-tag">${product.category}</span>
          <span class="product-rating" aria-label="Rated ${product.rating} out of 5">
            <span class="rating-star" aria-hidden="true">★</span>
            <span>${product.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3 class="product-name" data-action="quick-view" data-id="${product.id}">${product.name}</h3>

        <div class="product-card-footer">
          ${priceMarkup}
          <div class="card-actions-group">
            <button
              type="button"
              class="card-qv-inline"
              data-action="quick-view"
              data-id="${product.id}"
              aria-label="Quick view ${product.name}"
            >
              View
            </button>
            <button
              type="button"
              class="add-to-cart-btn"
              data-action="add-to-cart"
              data-id="${product.id}"
              ${product.stock <= 0 ? "disabled" : ""}
            >
              ${product.stock > 0 ? "Add to Bag" : "Sold Out"}
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

/**
 * Render Featured Collection products dynamically.
 */
function renderFeaturedProducts() {
  const featuredGrid = document.getElementById("featured-grid");
  if (!featuredGrid) return;

  const featuredItems = SHOPORA_PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  featuredGrid.innerHTML = featuredItems
    .map((product, index) => createProductCardHTML(product, index))
    .join("");
}

/**
 * Render New Arrivals grid dynamically.
 */
function renderNewArrivals() {
  const grid = document.getElementById("new-arrivals-grid");
  if (!grid) return;

  const items = SHOPORA_PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);
  grid.innerHTML = items.map((product) => createProductCardHTML(product)).join("");
}

/**
 * Render Best Sellers grid dynamically.
 */
function renderBestSellers() {
  const grid = document.getElementById("best-sellers-grid");
  if (!grid) return;

  const items = SHOPORA_PRODUCTS.filter((p) => p.isBestSeller)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 8);
  grid.innerHTML = items.map((product) => createProductCardHTML(product)).join("");
}

/**
 * Render category filter pills with accurate dynamic product counts.
 */
function renderCategoryFilters() {
  const container = document.getElementById("category-filters");
  if (!container) return;

  const categories = ["All", ...SHOPORA_CATEGORIES];
  container.innerHTML = categories
    .map((cat) => {
      const count =
        cat === "All"
          ? SHOPORA_PRODUCTS.length
          : SHOPORA_PRODUCTS.filter((p) => p.category === cat).length;
      const isActive = catalogState.activeCategory === cat;
      return `
        <button
          type="button"
          class="filter-pill ${isActive ? "active" : ""}"
          data-category="${cat}"
          role="tab"
          aria-selected="${isActive}"
        >
          ${cat} (${count})
        </button>
      `;
    })
    .join("");

  // Sync category pillar counts
  document.querySelectorAll("[data-pillar-count]").forEach((el) => {
    const cat = el.dataset.pillarCount;
    const count = SHOPORA_PRODUCTS.filter((p) => p.category === cat).length;
    el.textContent = `${count} items`;
  });
}

/**
 * Render main product catalog grid.
 * @param {Array<object>} products
 */
function renderProducts(products = SHOPORA_PRODUCTS) {
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-catalog-state");
  const counter = document.getElementById("results-counter");
  if (!grid || !emptyState) return;

  if (counter) {
    const label = products.length === 1 ? "piece" : "pieces";
    counter.textContent = `Showing ${products.length} ${label}`;
  }

  if (products.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = products.map((product) => createProductCardHTML(product)).join("");
}

/**
 * Sort a product list according to catalogState.sortBy.
 * @param {Array<object>} list
 * @returns {Array<object>}
 */
function sortProductsList(list) {
  const sorted = [...list];
  if (catalogState.sortBy === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (catalogState.sortBy === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (catalogState.sortBy === "popularity") {
    sorted.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  } else {
    // Featured / default order: featured first, then ID order
    sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.id - b.id);
  }
  return sorted;
}

/**
 * Filter and sort products using active category, search query, and sort order.
 */
function filterProducts() {
  const query = catalogState.searchQuery.trim().toLowerCase();
  const category = catalogState.activeCategory;

  const filtered = SHOPORA_PRODUCTS.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesSearch =
      query === "" ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  renderProducts(sortProductsList(filtered));
}

/**
 * Change sorting mode and re-render filtered products.
 * @param {string} sortValue
 */
function sortProducts(sortValue) {
  catalogState.sortBy = sortValue || "featured";
  const selectEl = document.getElementById("sort-select");
  if (selectEl && selectEl.value !== catalogState.sortBy) {
    selectEl.value = catalogState.sortBy;
  }
  filterProducts();
}

/**
 * Update search query and trigger real-time filtering.
 * @param {string} query
 */
function searchProducts(query) {
  catalogState.searchQuery = query || "";
  const mainSearch = document.getElementById("search-input");
  const navSearch = document.getElementById("nav-search-input");
  const clearBtn = document.getElementById("clear-search-btn");

  if (mainSearch && mainSearch.value !== catalogState.searchQuery) {
    mainSearch.value = catalogState.searchQuery;
  }
  if (navSearch && navSearch.value !== catalogState.searchQuery) {
    navSearch.value = catalogState.searchQuery;
  }
  if (clearBtn) {
    clearBtn.hidden = catalogState.searchQuery.trim() === "";
  }

  filterProducts();
}

/**
 * Activate a category filter pill and re-filter products.
 * @param {string} category
 */
function selectCategory(category) {
  catalogState.activeCategory = category;

  document.querySelectorAll("#category-filters .filter-pill").forEach((pill) => {
    const isMatch = pill.dataset.category === category;
    pill.classList.toggle("active", isMatch);
    pill.setAttribute("aria-selected", String(isMatch));
  });

  filterProducts();
}

/**
 * Open Product Quick View Modal with full details and quantity selector.
 * @param {number} productId
 */
function openQuickView(productId) {
  const product = getProductById(productId);
  const modal = document.getElementById("quick-view-modal");
  const content = document.getElementById("quick-view-content");
  const backdrop = document.getElementById("ui-backdrop");
  if (!product || !modal || !content || !backdrop) return;

  closeAllOverlays({ keepQuickView: true });

  let selectedQty = 1;
  const wishlisted = isInWishlist(product.id);
  const stockLabel =
    product.stock > 5
      ? `In Stock · ${product.stock} pieces available`
      : `Low Stock · Only ${product.stock} left`;

  content.innerHTML = `
    <div class="qv-media">
      <img
        src="${product.image}"
        alt="${product.name}"
        class="${product.image.endsWith(".webp") ? "studio-blend" : ""}"
        onerror="this.src='assets/images/prod-amber-cuff.jpg'"
      />
    </div>
    <div class="qv-body">
      <div class="product-meta-top">
        <span class="editorial-label accent-orange">${product.category}${product.badge ? ` · ${product.badge}` : ""}</span>
        <span class="product-rating">
          <span class="rating-star" aria-hidden="true">★</span>
          <span>${product.rating.toFixed(1)} / 5.0</span>
        </span>
      </div>

      <h2 class="qv-title" id="qv-title">${product.name}</h2>

      <div class="qv-price-row">
        <div style="display:flex; align-items:baseline; gap:10px;">
          <span class="qv-price">${formatINR(product.price)}</span>
          ${product.originalPrice ? `<span class="price-original">${formatINR(product.originalPrice)}</span>` : ""}
        </div>
        <span class="qv-stock ${product.stock <= 5 ? "low" : ""}">${stockLabel}</span>
      </div>

      <p class="qv-desc">${product.description}</p>

      <div class="qv-controls">
        <div class="qty-stepper" aria-label="Select quantity">
          <button type="button" class="qty-btn" id="qv-qty-dec" aria-label="Decrease quantity">−</button>
          <span class="qty-val" id="qv-qty-val">1</span>
          <button type="button" class="qty-btn" id="qv-qty-inc" aria-label="Increase quantity">+</button>
        </div>

        <button type="button" class="btn btn-primary" id="qv-add-btn">
          Add to Bag
        </button>

        <button
          type="button"
          class="icon-btn wishlist-card-btn ${wishlisted ? "active" : ""}"
          style="position: static;"
          data-wishlist-id="${product.id}"
          id="qv-wishlist-btn"
          aria-pressed="${wishlisted}"
          aria-label="${wishlisted ? "Remove from wishlist" : "Add to wishlist"}"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M12 20.4s-7.5-4.7-9.4-9.2C1.2 7.9 3.4 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.8 1.5-1.7 3.2-2.8 5.2-2.8 3.4 0 5.6 3.4 4.2 6.7-1.9 4.5-9.4 9.2-9.4 9.2z" />
          </svg>
        </button>
      </div>
    </div>
  `;

  const qtyValEl = document.getElementById("qv-qty-val");
  const decBtn = document.getElementById("qv-qty-dec");
  const incBtn = document.getElementById("qv-qty-inc");

  const updateQtyDisplay = () => {
    if (qtyValEl) qtyValEl.textContent = String(selectedQty);
    if (decBtn) decBtn.disabled = selectedQty <= 1;
    if (incBtn) incBtn.disabled = selectedQty >= product.stock;
  };
  updateQtyDisplay();

  decBtn?.addEventListener("click", () => {
    if (selectedQty > 1) {
      selectedQty -= 1;
      updateQtyDisplay();
    }
  });

  incBtn?.addEventListener("click", () => {
    if (selectedQty < product.stock) {
      selectedQty += 1;
      updateQtyDisplay();
    }
  });

  document.getElementById("qv-add-btn")?.addEventListener("click", () => {
    addToCart(product.id, selectedQty);
    closeQuickView();
  });

  document.getElementById("qv-wishlist-btn")?.addEventListener("click", () => {
    toggleWishlist(product.id);
  });

  backdrop.hidden = false;
  modal.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("visible"));
  document.body.classList.add("no-scroll");
}

/**
 * Close Quick View modal.
 */
function closeQuickView() {
  const modal = document.getElementById("quick-view-modal");
  if (!modal) return;
  modal.hidden = true;
  syncBackdropVisibility();
}

/**
 * Open Footer Client Care Info Modal.
 * @param {"contact"|"support"|"privacy"|"terms"} topic
 */
function openInfoModal(topic) {
  const modal = document.getElementById("info-modal");
  const backdrop = document.getElementById("ui-backdrop");
  const eyebrow = document.getElementById("info-modal-eyebrow");
  const title = document.getElementById("info-modal-title");
  const body = document.getElementById("info-modal-body");
  if (!modal || !backdrop || !eyebrow || !title || !body) return;

  const contentMap = {
    contact: {
      eyebrow: "ATELIER CONCIERGE",
      title: "Contact SHOPORA",
      html: `
        <p>Visit our flagship editorial studio or reach our concierge team Monday through Saturday, 10:00 AM – 7:00 PM IST.</p>
        <p><strong>Atelier Address:</strong> 14 Kala Ghoda Courtyard, Fort, Mumbai 400001</p>
        <p><strong>Email:</strong> concierge@shopora-atelier.in</p>
        <p><strong>Telephone:</strong> +91 22 4890 1120</p>
      `
    },
    support: {
      eyebrow: "CLIENT CARE",
      title: "Customer Support & Delivery",
      html: `
        <p><strong>Delivery Policy:</strong> Complimentary insured courier delivery on orders of ₹5,000 and above. Orders below ₹5,000 carry a flat ₹199 delivery fee.</p>
        <p><strong>Atelier Privilege:</strong> Orders totaling ₹8,000 or more automatically receive a 10% reduction at bag and checkout.</p>
        <p><strong>Returns:</strong> Unworn garments and sealed apothecary vessels may be returned within 14 days of arrival.</p>
      `
    },
    privacy: {
      eyebrow: "LEGAL",
      title: "Privacy Policy",
      html: `
        <p>SHOPORA respects your quiet digital space. Your shopping bag and wishlist preferences are stored locally in your browser via LocalStorage so your curation persists seamlessly across visits.</p>
        <p>Simulated checkout details entered in this demonstration application remain strictly within your current browser session and are not transmitted to external servers.</p>
      `
    },
    terms: {
      eyebrow: "LEGAL",
      title: "Terms and Conditions",
      html: `
        <p>All product descriptions, botanical formulations, and pricing displayed in Indian Rupees (₹) are subject to seasonal studio availability.</p>
        <p>Orders placed through this storefront represent a simulated editorial checkout experience built for demonstration purposes.</p>
      `
    }
  };

  const entry = contentMap[topic] || contentMap.contact;
  eyebrow.textContent = entry.eyebrow;
  title.textContent = entry.title;
  body.innerHTML = entry.html;

  closeAllOverlays();
  backdrop.hidden = false;
  modal.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("visible"));
  document.body.classList.add("no-scroll");
}

function closeInfoModal() {
  const modal = document.getElementById("info-modal");
  if (!modal) return;
  modal.hidden = true;
  syncBackdropVisibility();
}

/**
 * Close all drawers/modals except optional keep flags.
 */
function closeAllOverlays(options = {}) {
  if (!options.keepCart) {
    document.getElementById("cart-drawer")?.classList.remove("open");
    document.getElementById("cart-drawer")?.setAttribute("aria-hidden", "true");
  }
  if (!options.keepWishlist) {
    document.getElementById("wishlist-drawer")?.classList.remove("open");
    document.getElementById("wishlist-drawer")?.setAttribute("aria-hidden", "true");
  }
  if (!options.keepQuickView) {
    const qv = document.getElementById("quick-view-modal");
    if (qv) qv.hidden = true;
  }
  if (!options.keepCheckout) {
    const co = document.getElementById("checkout-modal");
    if (co) co.hidden = true;
  }
  const info = document.getElementById("info-modal");
  if (info) info.hidden = true;

  closeMobileMenu();
  syncBackdropVisibility();
}

/**
 * Hide backdrop & restore body scroll if no drawer or modal remains open.
 */
function syncBackdropVisibility() {
  const cartOpen = document.getElementById("cart-drawer")?.classList.contains("open");
  const wishlistOpen = document.getElementById("wishlist-drawer")?.classList.contains("open");
  const qvOpen = !document.getElementById("quick-view-modal")?.hidden;
  const coOpen = !document.getElementById("checkout-modal")?.hidden;
  const infoOpen = !document.getElementById("info-modal")?.hidden;
  const mobileOpen = document.getElementById("mobile-drawer")?.classList.contains("open");

  const anyOpen = Boolean(cartOpen || wishlistOpen || qvOpen || coOpen || infoOpen || mobileOpen);
  const backdrop = document.getElementById("ui-backdrop");

  if (!anyOpen && backdrop) {
    backdrop.classList.remove("visible");
    setTimeout(() => {
      if (!document.body.classList.contains("no-scroll")) return;
      backdrop.hidden = true;
      document.body.classList.remove("no-scroll");
    }, 220);
    document.body.classList.remove("no-scroll");
    backdrop.hidden = true;
  }
}

function openMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  const btn = document.getElementById("mobile-menu-btn");
  if (!drawer || !btn) return;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  btn.setAttribute("aria-expanded", "true");
  document.body.classList.add("no-scroll");
}

function closeMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  const btn = document.getElementById("mobile-menu-btn");
  if (!drawer || !btn) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  btn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}

/**
 * Initialize event listeners, scroll animations, and persisted state.
 */
function initApp() {
  // 1. Load LocalStorage state
  loadCart();
  loadWishlist();
  updateCartCount();
  updateWishlistCount();

  // 2. Dynamic initial render
  renderCategoryFilters();
  renderFeaturedProducts();
  renderNewArrivals();
  renderBestSellers();
  filterProducts();
  renderCart();
  renderWishlist();

  // 3. Delegated clicks for product grids (Featured, New Arrivals, Best Sellers & Main Collection)
  const handleProductGridClick = (event) => {
    const actionEl = event.target.closest("[data-action]");
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    const productId = Number(actionEl.dataset.id);
    if (!productId) return;

    if (action === "quick-view") {
      openQuickView(productId);
    } else if (action === "add-to-cart") {
      addToCart(productId, 1);
    } else if (action === "toggle-wishlist") {
      event.stopPropagation();
      toggleWishlist(productId);
    }
  };

  document.getElementById("product-grid")?.addEventListener("click", handleProductGridClick);
  document.getElementById("featured-grid")?.addEventListener("click", handleProductGridClick);
  document.getElementById("new-arrivals-grid")?.addEventListener("click", handleProductGridClick);
  document.getElementById("best-sellers-grid")?.addEventListener("click", handleProductGridClick);

  // 4. Delegated clicks for Cart Drawer items
  document.getElementById("cart-items-container")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;

    if (btn.dataset.action === "increase") {
      updateQuantity(id, item.quantity + 1);
    } else if (btn.dataset.action === "decrease") {
      updateQuantity(id, item.quantity - 1);
    } else if (btn.dataset.action === "remove") {
      removeFromCart(id);
    }
  });

  // 5. Delegated clicks for Wishlist Drawer items
  document.getElementById("wishlist-items-container")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-wishlist-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (btn.dataset.wishlistAction === "move") {
      moveWishlistToCart(id);
    } else if (btn.dataset.wishlistAction === "remove") {
      toggleWishlist(id);
    }
  });

  // 6. Category filter pills
  document.getElementById("category-filters")?.addEventListener("click", (event) => {
    const pill = event.target.closest(".filter-pill");
    if (!pill) return;
    selectCategory(pill.dataset.category);
  });

  // Category editorial pillars jump to collection + filter
  document.getElementById("category-editorial-grid")?.addEventListener("click", (event) => {
    const pillar = event.target.closest(".category-pillar");
    if (!pillar) return;
    const cat = pillar.dataset.categoryJump;
    if (cat) {
      selectCategory(cat);
      document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  // 7. Search inputs & Sort dropdown
  document.getElementById("sort-select")?.addEventListener("change", (e) => {
    sortProducts(e.target.value);
  });

  const searchInput = document.getElementById("search-input");
  const navSearchInput = document.getElementById("nav-search-input");
  const navSearchBar = document.getElementById("nav-search-bar");
  const navSearchToggle = document.getElementById("nav-search-toggle");

  searchInput?.addEventListener("input", (e) => searchProducts(e.target.value));
  navSearchInput?.addEventListener("input", (e) => searchProducts(e.target.value));

  navSearchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  document.getElementById("nav-search-go")?.addEventListener("click", () => {
    if (navSearchBar) navSearchBar.hidden = true;
    navSearchToggle?.setAttribute("aria-expanded", "false");
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  });

  navSearchToggle?.addEventListener("click", () => {
    if (!navSearchBar) return;
    const willOpen = navSearchBar.hidden;
    navSearchBar.hidden = !willOpen;
    navSearchToggle.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) {
      navSearchInput?.focus();
    }
  });

  document.getElementById("nav-search-close")?.addEventListener("click", () => {
    if (navSearchBar) navSearchBar.hidden = true;
    navSearchToggle?.setAttribute("aria-expanded", "false");
  });

  document.getElementById("clear-search-btn")?.addEventListener("click", () => {
    searchProducts("");
    searchInput?.focus();
  });

  document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
    catalogState.activeCategory = "All";
    catalogState.searchQuery = "";
    catalogState.sortBy = "featured";
    const sortEl = document.getElementById("sort-select");
    if (sortEl) sortEl.value = "featured";
    selectCategory("All");
    searchProducts("");
  });

  // 8. Header Drawer & Modal Controls
  document.getElementById("cart-toggle-btn")?.addEventListener("click", openCartDrawer);
  document.getElementById("cart-close-btn")?.addEventListener("click", closeCartDrawer);
  document.getElementById("wishlist-toggle-btn")?.addEventListener("click", openWishlistDrawer);
  document.getElementById("wishlist-close-btn")?.addEventListener("click", closeWishlistDrawer);
  document.getElementById("qv-close-btn")?.addEventListener("click", closeQuickView);
  document.getElementById("checkout-close-btn")?.addEventListener("click", closeCheckout);
  document.getElementById("info-close-btn")?.addEventListener("click", closeInfoModal);
  document.getElementById("ui-backdrop")?.addEventListener("click", () => closeAllOverlays());

  // Checkout navigation & form submit
  document.getElementById("back-to-cart-btn")?.addEventListener("click", () => {
    closeCheckout();
    openCartDrawer();
  });
  document.getElementById("checkout-form")?.addEventListener("submit", confirmOrder);

  // Mobile Menu
  document.getElementById("mobile-menu-btn")?.addEventListener("click", openMobileMenu);
  document.getElementById("mobile-drawer-close")?.addEventListener("click", closeMobileMenu);
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Footer Info Modals
  document.querySelectorAll("[data-info-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openInfoModal(btn.dataset.infoModal));
  });

  // Escape key closes open overlays
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllOverlays();
      if (navSearchBar && !navSearchBar.hidden) {
        navSearchBar.hidden = true;
        navSearchToggle?.setAttribute("aria-expanded", "false");
      }
    }
  });

  // 9. Newsletter validation
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!newsletterEmail || !newsletterFeedback) return;

    const email = newsletterEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      newsletterFeedback.textContent = "Please enter a valid email address to subscribe.";
      newsletterFeedback.className = "form-feedback error";
      newsletterEmail.focus();
      return;
    }

    newsletterFeedback.textContent = "Welcome to The Sunday Dispatch. Your invitation is confirmed.";
    newsletterFeedback.className = "form-feedback success";
    showNotification("Subscribed to SHOPORA Sunday Dispatch.");
    newsletterForm.reset();
  });

  // 10. Sticky Header + Subtle Parallax + Scroll Reveal
  const header = document.getElementById("site-header");
  const parallaxEls = document.querySelectorAll(".parallax-target");

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", scrollY > 24);
    }

    // Subtle editorial parallax on desktop viewports
    if (window.innerWidth > 960) {
      parallaxEls.forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.06);
        const rect = el.getBoundingClientRect();
        const offset = (window.innerHeight / 2 - rect.top) * speed;
        el.style.transform = `translateY(${Math.max(-24, Math.min(24, offset))}px)`;
      });
    }

    // Highlight active section nav link
    const sections = ["home", "categories", "collection", "about"];
    let current = "home";
    sections.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && scrollY >= sec.offsetTop - 160) {
        current = id;
      }
    });
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === current);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Scroll-reveal observer for secondary sections
  const revealTargets = document.querySelectorAll(
    ".featured-section, .curated-section, .categories-section, .collection-section, .story-section, .promo-banner-section, .newsletter-section"
  );
  if ("IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("scroll-reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }
}

document.addEventListener("DOMContentLoaded", initApp);
