/* ==========================================================================
   SHOPORA — Wishlist Management & LocalStorage Persistence
   ========================================================================== */

const WISHLIST_STORAGE_KEY = "shopora_wishlist";
let wishlist = [];

/**
 * Load saved product IDs from LocalStorage.
 * @returns {number[]}
 */
function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) {
      wishlist = [];
      return wishlist;
    }
    const parsed = JSON.parse(raw);
    wishlist = Array.isArray(parsed)
      ? parsed.filter((id) => Boolean(getProductById(id)))
      : [];
  } catch (error) {
    console.error("Failed to load wishlist:", error);
    wishlist = [];
  }
  return wishlist;
}

/**
 * Persist wishlist IDs to LocalStorage.
 */
function saveWishlist() {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  } catch (error) {
    console.error("Failed to save wishlist:", error);
  }
}

/**
 * Check whether a product is currently saved in the wishlist.
 * @param {number} productId
 * @returns {boolean}
 */
function isInWishlist(productId) {
  return wishlist.includes(Number(productId));
}

/**
 * Toggle a product in or out of the wishlist.
 * @param {number} productId
 */
function toggleWishlist(productId) {
  const id = Number(productId);
  const product = getProductById(id);
  if (!product) return;

  if (isInWishlist(id)) {
    wishlist = wishlist.filter((item) => item !== id);
    showNotification(`Removed "${product.name}" from wishlist.`);
  } else {
    wishlist.push(id);
    showNotification(`Saved "${product.name}" to your wishlist.`);
  }

  saveWishlist();
  updateWishlistCount();
  renderWishlist();
  // Sync heart button states in product grids & quick view
  syncWishlistButtons(id);
}

/**
 * Move a wishlist item directly into the shopping bag.
 * @param {number} productId
 */
function moveWishlistToCart(productId) {
  const id = Number(productId);
  const product = getProductById(id);
  if (!product) return;

  addToCart(id, 1);
  wishlist = wishlist.filter((item) => item !== id);
  saveWishlist();
  updateWishlistCount();
  renderWishlist();
  syncWishlistButtons(id);
}

/**
 * Update header wishlist count badge.
 */
function updateWishlistCount() {
  const badge = document.getElementById("wishlist-count");
  if (!badge) return;
  badge.textContent = String(wishlist.length);
  badge.classList.remove("bump");
  void badge.offsetWidth;
  badge.classList.add("bump");
}

/**
 * Keep all rendered heart buttons in sync for a given product ID.
 * @param {number} productId
 */
function syncWishlistButtons(productId) {
  const active = isInWishlist(productId);
  document
    .querySelectorAll(`[data-wishlist-id="${productId}"]`)
    .forEach((btn) => {
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
      btn.setAttribute(
        "aria-label",
        active ? "Remove from wishlist" : "Add to wishlist"
      );
    });
}

/**
 * Render saved wishlist products inside the wishlist drawer.
 */
function renderWishlist() {
  const container = document.getElementById("wishlist-items-container");
  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <span class="editorial-label accent-orange">SAVED FOR LATER</span>
        <h3>No saved pieces yet.</h3>
        <p>Tap the heart icon on any piece in the collection to curate your personal edit.</p>
        <button type="button" class="btn btn-outline" id="empty-wishlist-browse">Browse Archive</button>
      </div>
    `;
    const browseBtn = document.getElementById("empty-wishlist-browse");
    if (browseBtn) {
      browseBtn.addEventListener("click", () => {
        closeWishlistDrawer();
        document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
      });
    }
    return;
  }

  container.innerHTML = wishlist
    .map((id) => {
      const product = getProductById(id);
      if (!product) return "";
      return `
        <article class="wishlist-item" data-id="${product.id}">
          <img
            src="${product.image}"
            alt="${product.name}"
            class="cart-item-img"
            onerror="this.src='assets/images/prod-amber-cuff.jpg'"
          />
          <div class="cart-item-details">
            <span class="editorial-label-xs">${product.category}</span>
            <h3 class="cart-item-name">${product.name}</h3>
            <span class="cart-item-unit">${formatINR(product.price)}</span>
            <div class="wishlist-item-actions">
              <button
                type="button"
                class="btn-xs-plum"
                data-wishlist-action="move"
                data-id="${product.id}"
              >
                Move to Bag
              </button>
              <button
                type="button"
                class="btn-xs-outline"
                data-wishlist-action="remove"
                data-id="${product.id}"
              >
                Remove
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/**
 * Open the Wishlist slide-over drawer.
 */
function openWishlistDrawer() {
  closeAllOverlays({ keepWishlist: true });
  const drawer = document.getElementById("wishlist-drawer");
  const backdrop = document.getElementById("ui-backdrop");
  if (!drawer || !backdrop) return;

  renderWishlist();
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add("visible");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  });
  document.body.classList.add("no-scroll");
}

/**
 * Close the Wishlist slide-over drawer.
 */
function closeWishlistDrawer() {
  const drawer = document.getElementById("wishlist-drawer");
  if (!drawer) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  syncBackdropVisibility();
}
