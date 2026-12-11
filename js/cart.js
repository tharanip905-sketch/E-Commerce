/* ==========================================================================
   SHOPORA — Shopping Cart State, Calculations & LocalStorage Persistence
   Delivery Policy:
     - Orders >= ₹5,000 : Complimentary Delivery (₹0)
     - Orders <  ₹5,000 : Standard Editorial Courier (₹199)
   Discount Policy:
     - Orders >= ₹8,000 : 10% Atelier Privilege Discount
   ========================================================================== */

const CART_STORAGE_KEY = "shopora_cart";
const FREE_DELIVERY_THRESHOLD = 5000;
const STANDARD_DELIVERY_FEE = 199;
const DISCOUNT_THRESHOLD = 8000;
const DISCOUNT_RATE = 0.1;

let cart = [];

/**
 * Load cart data safely from LocalStorage.
 * @returns {Array<{id: number, quantity: number}>}
 */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      cart = [];
      return cart;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cart = [];
      return cart;
    }
    // Filter out invalid or removed product references
    cart = parsed.filter((entry) => {
      const product = getProductById(entry.id);
      return product && Number.isInteger(entry.quantity) && entry.quantity > 0;
    });
  } catch (error) {
    console.error("Failed to load cart from LocalStorage:", error);
    cart = [];
  }
  return cart;
}

/**
 * Persist current cart state to LocalStorage.
 */
function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Failed to save cart to LocalStorage:", error);
  }
}

/**
 * Add a product to the cart or increment quantity if already present.
 * @param {number} productId
 * @param {number} quantity
 */
function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return false;

  const qtyToAdd = Math.max(1, Number(quantity) || 1);
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    const nextQty = existingItem.quantity + qtyToAdd;
    if (nextQty > product.stock) {
      existingItem.quantity = product.stock;
      showNotification(`Maximum available stock (${product.stock}) reached for ${product.name}.`);
    } else {
      existingItem.quantity = nextQty;
      showNotification(`Updated "${product.name}" quantity in bag.`);
    }
  } else {
    const initialQty = Math.min(qtyToAdd, product.stock);
    cart.push({ id: product.id, quantity: initialQty });
    showNotification(`Added "${product.name}" to your shopping bag.`);
  }

  saveCart();
  updateCartCount();
  renderCart();
  return true;
}

/**
 * Update quantity for a specific cart item. Removes item if quantity <= 0.
 * @param {number} productId
 * @param {number} newQuantity
 */
function updateQuantity(productId, newQuantity) {
  const product = getProductById(productId);
  const index = cart.findIndex((item) => item.id === Number(productId));
  if (index === -1 || !product) return;

  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }

  if (newQuantity > product.stock) {
    cart[index].quantity = product.stock;
    showNotification(`Only ${product.stock} pieces available for ${product.name}.`);
  } else {
    cart[index].quantity = newQuantity;
  }

  saveCart();
  updateCartCount();
  renderCart();
}

/**
 * Remove a product completely from the shopping cart.
 * @param {number} productId
 */
function removeFromCart(productId) {
  const product = getProductById(productId);
  cart = cart.filter((item) => item.id !== Number(productId));
  saveCart();
  updateCartCount();
  renderCart();
  if (product) {
    showNotification(`Removed "${product.name}" from your bag.`);
  }
}

/**
 * Clear all items from the cart (called after confirmed order).
 */
function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
}

/**
 * Update the live shopping bag item count badge in the navbar.
 */
function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = String(totalItems);
  badge.classList.remove("bump");
  void badge.offsetWidth; // trigger CSS reflow for subtle bump animation
  badge.classList.add("bump");
}

/**
 * Calculate cart subtotal (sum of unit price * quantity).
 * @returns {number}
 */
function calculateSubtotal() {
  return cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    if (!product) return sum;
    return sum + product.price * item.quantity;
  }, 0);
}

/**
 * Calculate complete order pricing breakdown.
 * @returns {{subtotal: number, deliveryFee: number, discount: number, total: number}}
 */
function calculateTotal() {
  const subtotal = calculateSubtotal();
  if (subtotal === 0) {
    return { subtotal: 0, deliveryFee: 0, discount: 0, total: 0 };
  }

  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const discount = subtotal >= DISCOUNT_THRESHOLD ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  const total = subtotal + deliveryFee - discount;

  return { subtotal, deliveryFee, discount, total };
}

/**
 * Render the shopping cart items and live summary inside the cart drawer.
 */
function renderCart() {
  const container = document.getElementById("cart-items-container");
  const footer = document.getElementById("cart-footer");
  const policyBar = document.getElementById("cart-policy-bar");
  if (!container || !footer) return;

  if (cart.length === 0) {
    if (policyBar) {
      policyBar.textContent = "Complimentary delivery at ₹5,000+ · 10% Atelier discount at ₹8,000+";
    }
    container.innerHTML = `
      <div class="drawer-empty">
        <span class="editorial-label accent-orange">EMPTY SELECTION</span>
        <h3>Your shopping bag is quiet.</h3>
        <p>Explore our botanical archive to curate garments, scents, and objects for everyday living.</p>
        <button type="button" class="btn btn-primary" id="empty-cart-explore">Explore Collection</button>
      </div>
    `;
    footer.innerHTML = "";

    const exploreBtn = document.getElementById("empty-cart-explore");
    if (exploreBtn) {
      exploreBtn.addEventListener("click", () => {
        closeCartDrawer();
        document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
      });
    }
    return;
  }

  const { subtotal, deliveryFee, discount, total } = calculateTotal();

  if (policyBar) {
    if (subtotal < FREE_DELIVERY_THRESHOLD) {
      const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
      policyBar.textContent = `Add ${formatINR(remaining)} more for complimentary delivery.`;
    } else if (subtotal < DISCOUNT_THRESHOLD) {
      const remaining = DISCOUNT_THRESHOLD - subtotal;
      policyBar.textContent = `Complimentary delivery unlocked · Add ${formatINR(remaining)} for 10% Atelier discount.`;
    } else {
      policyBar.textContent = "Complimentary delivery & 10% Atelier Privilege applied.";
    }
  }

  container.innerHTML = cart
    .map((item) => {
      const product = getProductById(item.id);
      if (!product) return "";
      const itemSubtotal = product.price * item.quantity;

      return `
        <article class="cart-item" data-cart-id="${product.id}">
          <img
            src="${product.image}"
            alt="${product.name}"
            class="cart-item-img"
            onerror="this.src='assets/images/prod-amber-cuff.jpg'"
          />
          <div class="cart-item-details">
            <div class="cart-item-head">
              <h3 class="cart-item-name">${product.name}</h3>
              <button
                type="button"
                class="remove-item-btn"
                data-action="remove"
                data-id="${product.id}"
                aria-label="Remove ${product.name} from bag"
              >
                Remove
              </button>
            </div>
            <span class="cart-item-unit">${formatINR(product.price)} each</span>
            <div class="cart-item-bottom">
              <div class="qty-stepper" aria-label="Quantity selector for ${product.name}">
                <button
                  type="button"
                  class="qty-btn"
                  data-action="decrease"
                  data-id="${product.id}"
                  aria-label="Decrease quantity"
                >−</button>
                <span class="qty-val">${item.quantity}</span>
                <button
                  type="button"
                  class="qty-btn"
                  data-action="increase"
                  data-id="${product.id}"
                  aria-label="Increase quantity"
                  ${item.quantity >= product.stock ? "disabled" : ""}
                >+</button>
              </div>
              <span class="cart-item-subtotal">${formatINR(itemSubtotal)}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  footer.innerHTML = `
    <div class="calc-rows">
      <div class="calc-row">
        <span>Subtotal</span>
        <span>${formatINR(subtotal)}</span>
      </div>
      <div class="calc-row">
        <span>Delivery Fee</span>
        <span>${deliveryFee === 0 ? "Complimentary" : formatINR(deliveryFee)}</span>
      </div>
      ${
        discount > 0
          ? `<div class="calc-row discount">
               <span>Atelier Privilege (10%)</span>
               <span>−${formatINR(discount)}</span>
             </div>`
          : ""
      }
      <div class="calc-row total">
        <span>Estimated Total</span>
        <span>${formatINR(total)}</span>
      </div>
    </div>
    <button type="button" class="btn btn-primary" style="width: 100%;" id="proceed-checkout-btn">
      Proceed to Checkout
    </button>
  `;

  const checkoutBtn = document.getElementById("proceed-checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      closeCartDrawer();
      openCheckout();
    });
  }
}

/**
 * Open the Shopping Bag slide-over drawer.
 */
function openCartDrawer() {
  closeAllOverlays({ keepCart: true });
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("ui-backdrop");
  if (!drawer || !backdrop) return;

  renderCart();
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add("visible");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  });
  document.body.classList.add("no-scroll");
}

/**
 * Close the Shopping Bag slide-over drawer.
 */
function closeCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (!drawer) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  syncBackdropVisibility();
}
