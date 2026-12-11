# SHOPORA — Luxury Botanical Editorial E-Commerce

> *"A calmer way to discover."*

SHOPORA is a responsive, interactive mini e-commerce web application crafted with HTML5, CSS3, and Vanilla JavaScript (ES6+). Designed around a luxury botanical editorial aesthetic, it pairs oversized serif typography, warm neutral tones, and architectural spacing with complete client-side shopping functionality.

---

## Color Palette & Design Language

- **Warm Beige:** `#E9DFD1`
- **Deep Plum:** `#32132F`
- **Burnt Orange:** `#F47B19`
- **Soft Ivory:** `#F8F3EC`
- **Muted Grey:** `#9B918B`
- **White:** `#FFFFFF`

Typography combines **Cormorant Garamond** (editorial serif headings) with **Plus Jakarta Sans** (clean UI controls, descriptions, and uppercase tracking labels).

---

## Project Structure

```text
shopora/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── products.js
│   ├── cart.js
│   ├── wishlist.js
│   ├── checkout.js
│   └── app.js
├── assets/
│   └── images/
│       ├── hero-botanical.jpg
│       ├── editorial-story.jpg
│       ├── prod-amber-cuff.jpg
│       ├── prod-facial-oil.jpg
│       ├── prod-fluted-vase.jpg
│       ├── prod-incense-burner.jpg
│       ├── prod-linen-throw.jpg
│       ├── prod-linen-trench.jpg
│       ├── prod-lip-tint.jpg
│       ├── prod-perfume.jpg
│       ├── prod-silk-dress.jpg
│       ├── prod-silk-skirt.jpg
│       └── prod-soy-candle.jpg
└── README.md
```

---

## Key Features

1. **Editorial Hero & Storytelling Sections**
   - Asymmetric landing hero with oversized typography (`SLOW IS A NEW WAY TO SHOP`), decorative architectural hairlines, glowing burnt-orange highlights, circular arrow CTA, and floating editorial stamp.
   - Featured Collection (4 signature pieces), Botanical Categories showcase, Editorial Story (`Find beauty in the everyday.`), Promotional Banner (`Thoughtfully chosen. Beautifully lived.`), Newsletter subscription with validation, and Client Care footer modals.

2. **Dynamic Product Catalog (42 Unique Products across 6 Categories)**
   - Categories: **Fashion** (7), **Accessories** (7), **Beauty** (7), **Lifestyle** (7), **Home Decor** (7), and **Footwear** (7).
   - Prices formatted in Indian Rupees (`₹`).
   - Every product has a unique ID, unique image URL, rating, stock count, featured/new-arrival/best-seller flags, popularity score, and editorial badges (`NEW`, `BESTSELLER`, `SALE`).
   - Responsive **4-column desktop**, **2-column tablet**, and **2-column mobile** grids.

3. **Real-Time Search, Category Counts & Sorting**
   - Category filter pills dynamically display accurate item counts (`All (42)`, `Fashion (7)`, etc.).
   - Sorting by **Featured**, **Popularity**, **Price: Low to High**, and **Price: High to Low**.
   - Case-insensitive search across product names and categories, combined cleanly with category filtering and sorting.
   - Dedicated **Featured Collection**, **New Arrivals**, and **Best Sellers** editorial sections.

4. **Product Quick View Modal**
   - Large product preview, full description, rating, stock indicator, quantity stepper capped at available stock, Add to Bag, and Wishlist toggle.

5. **Shopping Bag & Transparent Pricing Calculations**
   - Slide-over drawer preventing duplicate line items by incrementing quantities.
   - Instant item subtotal (`price × quantity`), cart subtotal, delivery fee, discount, and final total.
   - **Delivery & Discount Policy:**
     - Orders `₹5,000` and above: **Complimentary Delivery** (`₹0`), otherwise `₹199`.
     - Orders `₹8,000` and above: **10% Atelier Privilege Discount** automatically applied.
   - Persisted across page refreshes via `localStorage` (`shopora_cart`).

6. **Wishlist**
   - Save/remove pieces across sessions (`shopora_wishlist` in `localStorage`) and move saved pieces directly to the shopping bag.

7. **Checkout Preview & Simulated Order Confirmation**
   - Order summary with thumbnails, quantities, unit/line totals, and pricing breakdown.
   - Client-side validation for Full Name, Email Address, Phone Number, and Delivery Address.
   - Animated confirmation screen with generated order reference (`SHP-YYYY-XXXX`), ordered items summary, and cart clearing only after successful confirmation.

---

## How to Run Locally

Because SHOPORA uses pure HTML, CSS, and standard browser JavaScript without a build step, you can run it in either of two ways:

### Option 1: Local Static Server (Recommended)

Using Python (built-in):
```bash
cd shopora
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

Or using Node.js:
```bash
cd shopora
npx serve .
```

### Option 2: Direct Browser Launch
Open `shopora/index.html` directly in any modern browser (Chrome, Edge, Safari, Firefox).

---

## Testing Checklist

- [x] Website loads with zero console errors
- [x] Sticky navigation bar, expandable search bar, and mobile drawer work smoothly
- [x] 12 products and 4 featured pieces render dynamically from `js/products.js`
- [x] Real-time search and category pills filter accurately and combine cleanly
- [x] Quick View modal opens with stock limits and quantity selector
- [x] Add to Bag prevents duplicate entries and updates live navbar count
- [x] Quantity increase/decrease, item removal, subtotal, delivery fee, discount, and total calculate accurately
- [x] `localStorage` persists cart and wishlist across page reload
- [x] Wishlist drawer adds, removes, and moves items to bag
- [x] Checkout modal validates all customer fields and transitions to Order Confirmation
- [x] Cart clears only after confirmed simulated order
- [x] Responsive across desktop, tablet, and mobile viewports without horizontal scrolling
