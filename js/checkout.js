/* ==========================================================================
   SHOPORA — Checkout Preview, Form Validation & Simulated Order Confirmation
   ========================================================================== */

/**
 * Open the Checkout Preview Modal with current cart items and calculations.
 */
function openCheckout() {
  if (cart.length === 0) {
    showNotification("Your shopping bag is empty.");
    return;
  }

  closeAllOverlays({ keepCheckout: true });

  const modal = document.getElementById("checkout-modal");
  const backdrop = document.getElementById("ui-backdrop");
  const formStep = document.getElementById("checkout-step-form");
  const confirmStep = document.getElementById("checkout-step-confirmation");

  if (!modal || !backdrop || !formStep || !confirmStep) return;

  // Always start on step 1 (form preview)
  formStep.hidden = false;
  confirmStep.hidden = true;
  clearCheckoutErrors();
  renderCheckoutSummary();

  backdrop.hidden = false;
  modal.hidden = false;
  requestAnimationFrame(() => backdrop.classList.add("visible"));
  document.body.classList.add("no-scroll");

  document.getElementById("customer-name")?.focus();
}

/**
 * Close the Checkout Modal.
 */
function closeCheckout() {
  const modal = document.getElementById("checkout-modal");
  if (!modal) return;
  modal.hidden = true;
  syncBackdropVisibility();
}

/**
 * Populate selected products and live totals inside Checkout Summary.
 */
function renderCheckoutSummary() {
  const itemsList = document.getElementById("checkout-items-list");
  const totalsBox = document.getElementById("checkout-totals");
  if (!itemsList || !totalsBox) return;

  itemsList.innerHTML = cart
    .map((item) => {
      const product = getProductById(item.id);
      if (!product) return "";
      const lineTotal = product.price * item.quantity;
      return `
        <div class="checkout-item-row">
          <img
            src="${product.image}"
            alt="${product.name}"
            onerror="this.src='assets/images/prod-amber-cuff.jpg'"
          />
          <div>
            <p class="checkout-item-title">${product.name}</p>
            <p class="checkout-item-meta">Qty ${item.quantity} × ${formatINR(product.price)}</p>
          </div>
          <span class="checkout-item-price">${formatINR(lineTotal)}</span>
        </div>
      `;
    })
    .join("");

  const { subtotal, deliveryFee, discount, total } = calculateTotal();
  totalsBox.innerHTML = `
    <div class="calc-rows" style="margin-bottom: 0;">
      <div class="calc-row">
        <span>Subtotal</span>
        <span>${formatINR(subtotal)}</span>
      </div>
      <div class="calc-row">
        <span>Delivery Charges</span>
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
        <span>Final Total</span>
        <span>${formatINR(total)}</span>
      </div>
    </div>
  `;
}

/**
 * Clear validation error styles and messages in the checkout form.
 */
function clearCheckoutErrors() {
  const fields = ["customer-name", "customer-email", "customer-phone", "customer-address"];
  fields.forEach((id) => {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(`error-${id}`);
    if (input?.parentElement) {
      input.parentElement.classList.remove("has-error");
    }
    if (errorEl) {
      errorEl.textContent = "";
    }
  });
}

/**
 * Set an inline validation error on a specific checkout field.
 * @param {string} fieldId
 * @param {string} message
 */
function setFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`error-${fieldId}`);
  if (input?.parentElement) {
    input.parentElement.classList.add("has-error");
  }
  if (errorEl) {
    errorEl.textContent = message;
  }
}

/**
 * Validate customer checkout fields.
 * @returns {{valid: boolean, values: {fullName: string, email: string, phone: string, address: string}}}
 */
function validateCheckout() {
  clearCheckoutErrors();

  const fullName = (document.getElementById("customer-name")?.value || "").trim();
  const email = (document.getElementById("customer-email")?.value || "").trim();
  const phone = (document.getElementById("customer-phone")?.value || "").trim();
  const address = (document.getElementById("customer-address")?.value || "").trim();

  let valid = true;

  if (fullName.length < 2) {
    setFieldError("customer-name", "Please enter your full name (at least 2 characters).");
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setFieldError("customer-email", "Please enter a valid email address.");
    valid = false;
  }

  const digitsOnly = phone.replace(/\D/g, "");
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    setFieldError("customer-phone", "Please enter a valid 10-digit phone number.");
    valid = false;
  }

  if (address.length < 10) {
    setFieldError("customer-address", "Please provide a complete delivery address (min. 10 characters).");
    valid = false;
  }

  return {
    valid,
    values: { fullName, email, phone, address }
  };
}

/**
 * Confirm the simulated order, display confirmation screen, and clear cart only on success.
 * @param {Event} event
 */
function confirmOrder(event) {
  if (event) event.preventDefault();

  const { valid, values } = validateCheckout();
  if (!valid) {
    showNotification("Please review the highlighted delivery fields.");
    return;
  }

  if (cart.length === 0) {
    showNotification("Your shopping bag is empty.");
    return;
  }

  const submitBtn = document.getElementById("confirm-order-btn");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Confirming...";
  }

  // Snapshot purchased items & totals before clearing the cart
  const orderedSnapshot = cart
    .map((item) => {
      const product = getProductById(item.id);
      if (!product) return null;
      return {
        name: product.name,
        image: product.image,
        quantity: item.quantity,
        unitPrice: product.price,
        lineTotal: product.price * item.quantity
      };
    })
    .filter(Boolean);

  const totalsSnapshot = calculateTotal();
  const orderRef = `SHP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  setTimeout(() => {
    const formStep = document.getElementById("checkout-step-form");
    const confirmStep = document.getElementById("checkout-step-confirmation");
    const form = document.getElementById("checkout-form");

    if (formStep && confirmStep) {
      confirmStep.innerHTML = `
        <div class="confirmation-wrap">
          <div class="success-seal" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path class="success-check" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span class="editorial-label accent-orange">ORDER CONFIRMED</span>
          <h2>Thank you, ${escapeHtml(values.fullName)}.</h2>
          <p style="color: var(--plum-muted); max-width: 480px; margin: 0 auto;">
            Your atelier selection has been reserved. A confirmation dispatch has been prepared for <strong>${escapeHtml(values.email)}</strong>.
          </p>
          <div class="confirmation-ref">ORDER REFERENCE: ${orderRef}</div>

          <div class="confirmation-box">
            <h3 class="panel-subtitle" style="margin-bottom: 12px;">Ordered Pieces</h3>
            <div class="checkout-items-list" style="max-height: 220px;">
              ${orderedSnapshot
                .map(
                  (item) => `
                <div class="checkout-item-row">
                  <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/prod-amber-cuff.jpg'" />
                  <div>
                    <p class="checkout-item-title">${item.name}</p>
                    <p class="checkout-item-meta">Qty ${item.quantity} × ${formatINR(item.unitPrice)}</p>
                  </div>
                  <span class="checkout-item-price">${formatINR(item.lineTotal)}</span>
                </div>
              `
                )
                .join("")}
            </div>
            <div class="checkout-totals">
              <div class="calc-rows" style="margin-bottom: 0;">
                <div class="calc-row">
                  <span>Subtotal</span>
                  <span>${formatINR(totalsSnapshot.subtotal)}</span>
                </div>
                <div class="calc-row">
                  <span>Delivery</span>
                  <span>${totalsSnapshot.deliveryFee === 0 ? "Complimentary" : formatINR(totalsSnapshot.deliveryFee)}</span>
                </div>
                ${
                  totalsSnapshot.discount > 0
                    ? `<div class="calc-row discount">
                         <span>Atelier Privilege (10%)</span>
                         <span>−${formatINR(totalsSnapshot.discount)}</span>
                       </div>`
                    : ""
                }
                <div class="calc-row total">
                  <span>Total Paid</span>
                  <span>${formatINR(totalsSnapshot.total)}</span>
                </div>
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-primary" id="continue-shopping-btn">
            Continue Shopping
          </button>
        </div>
      `;

      formStep.hidden = true;
      confirmStep.hidden = false;

      document.getElementById("continue-shopping-btn")?.addEventListener("click", () => {
        closeCheckout();
        document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    // Clear purchased cart ONLY after successful confirmation
    clearCart();
    form?.reset();
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Confirm Order";
    }
    showNotification(`Order ${orderRef} confirmed.`);
  }, 420);
}

/**
 * Simple HTML escaping helper for user-supplied confirmation text.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
