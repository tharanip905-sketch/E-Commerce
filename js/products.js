/* ==========================================================================
   SHOPORA — Expanded Product Catalog (42 Unique Products · 6 Categories)
   Categories: Fashion, Accessories, Beauty, Lifestyle, Home Decor, Footwear
   All prices are in Indian Rupees (₹). Every product has a unique image URL.
   ========================================================================== */

const SHOPORA_CATEGORIES = [
  "Fashion",
  "Accessories",
  "Beauty",
  "Lifestyle",
  "Home Decor",
  "Footwear"
];

const SHOPORA_PRODUCTS = [
  // ========================================================================
  // 1. FASHION (7 Products)
  // ========================================================================
  {
    id: 1,
    name: "Sienna Raw Silk Wrap Dress",
    category: "Fashion",
    price: 6850,
    description:
      "Cut on the bias from hand-loomed mulberry raw silk in warm burnt sienna. Features an adjustable waist tie, fluid drape, and breathable unlined finish suited for unhurried afternoons.",
    image: "assets/images/prod-silk-dress.jpg",
    rating: 4.9,
    stock: 7,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 98,
    badge: "BESTSELLER"
  },
  {
    id: 2,
    name: "Atelier Organic Linen Trench",
    category: "Fashion",
    price: 9400,
    description:
      "Architectural double-breasted trench tailored from heavyweight organic Belgian flax in warm oatmeal beige. Finished with horn buttons and wide storm lapels.",
    image: "assets/images/prod-linen-trench.jpg",
    rating: 4.8,
    stock: 5,
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 92,
    badge: "NEW"
  },
  {
    id: 3,
    name: "Mulberry Silk Pleated Midi Skirt",
    category: "Fashion",
    price: 5900,
    originalPrice: 7200,
    description:
      "Sunburst knife-pleated midi skirt crafted in deep plum mulberry silk crepe. Moves with liquid grace and pairs effortlessly with raw linen or fine knits.",
    image: "assets/images/prod-silk-skirt.jpg",
    rating: 4.7,
    stock: 9,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 81,
    badge: "SALE"
  },
  {
    id: 4,
    name: "Noir Velvet Drape Evening Gown",
    category: "Fashion",
    price: 12400,
    description:
      "Floor-sweeping evening silhouette tailored in fluid matte crepe with softly gathered shoulders and an elongated column drape.",
    image: "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/1.webp",
    rating: 4.9,
    stock: 4,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 87,
    badge: "NEW"
  },
  {
    id: 5,
    name: "Botanical Meadow Linen Shift Dress",
    category: "Fashion",
    price: 4650,
    description:
      "Breezy A-line linen day dress with delicate waist shaping and breathable natural weave, designed for warm sunlit afternoons.",
    image: "https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/1.webp",
    rating: 4.6,
    stock: 11,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 74,
    badge: null
  },
  {
    id: 6,
    name: "Crimson & Charcoal Tailored Co-ord",
    category: "Fashion",
    price: 8950,
    originalPrice: 10500,
    description:
      "Structured wool-silk two-piece ensemble balancing crisp notched lapels with relaxed wide-leg movement.",
    image: "https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/1.webp",
    rating: 4.8,
    stock: 6,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 89,
    badge: "SALE"
  },
  {
    id: 7,
    name: "Slate Cotton Poplin Tunic",
    category: "Fashion",
    price: 3850,
    description:
      "Minimalist soft-washed organic cotton tunic featuring dropped shoulders, French seams, and an effortless draped hem.",
    image: "https://cdn.dummyjson.com/product-images/tops/gray-dress/1.webp",
    rating: 4.7,
    stock: 13,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 79,
    badge: "NEW"
  },

  // ========================================================================
  // 2. ACCESSORIES (7 Products)
  // ========================================================================
  {
    id: 8,
    name: "Sculptural Amber Resin Cuff",
    category: "Accessories",
    price: 2450,
    description:
      "Hand-poured translucent resin cuff swirling warm burnt amber and deep plum tones. Polished to a glass-like luster for an understated sculptural statement.",
    image: "assets/images/prod-amber-cuff.jpg",
    rating: 4.8,
    stock: 12,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 91,
    badge: "BESTSELLER"
  },
  {
    id: 9,
    name: "Handwoven Bridle & Raffia Tote",
    category: "Accessories",
    price: 4750,
    description:
      "Artisanal carryall combining sunlit woven natural fibers with vegetable-tanned bridle straps. Sized generously for market mornings, notebooks, and daily essentials.",
    image: "https://images.unsplash.com/photo-1526820463237-60878cb9b484?auto=format&fit=crop&w=900&q=85",
    rating: 4.9,
    stock: 6,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 95,
    badge: "BESTSELLER"
  },
  {
    id: 10,
    name: "Saddle-Stitched Pebbled Leather Satchel",
    category: "Accessories",
    price: 6400,
    description:
      "Supple full-grain leather crossbody satchel with brushed brass clasps, suede lining, and adjustable shoulder strap.",
    image: "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/1.webp",
    rating: 4.8,
    stock: 8,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 85,
    badge: "NEW"
  },
  {
    id: 11,
    name: "Atelier Structured Calfskin Bag",
    category: "Accessories",
    price: 8200,
    originalPrice: 9600,
    description:
      "Clean architectural top-handle handbag crafted in smooth calfskin with subtle gusseted compartments.",
    image: "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/1.webp",
    rating: 4.9,
    stock: 5,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 88,
    badge: "SALE"
  },
  {
    id: 12,
    name: "Riviera Acetate Sun Frames",
    category: "Accessories",
    price: 2950,
    description:
      "Hand-beveled cellulose acetate sunglasses fitted with UV400 tinted lenses and five-barrel gold hinges.",
    image: "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp",
    rating: 4.7,
    stock: 15,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 77,
    badge: null
  },
  {
    id: 13,
    name: "Brushed Champagne Gold Timepiece",
    category: "Accessories",
    price: 7450,
    description:
      "Ultra-slim minimalist dress watch with sunray champagne dial, sapphire crystal, and supple mesh link bracelet.",
    image: "https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/1.webp",
    rating: 4.8,
    stock: 7,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 83,
    badge: "NEW"
  },
  {
    id: 14,
    name: "Botanical Malachite Oval Drops",
    category: "Accessories",
    price: 2150,
    description:
      "Lustrous deep botanical green stone cabochons framed in 18k gold-vermeil bezels for luminous everyday poise.",
    image: "https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/1.webp",
    rating: 4.7,
    stock: 14,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 76,
    badge: null
  },

  // ========================================================================
  // 3. BEAUTY (7 Products)
  // ========================================================================
  {
    id: 15,
    name: "Neroli & Saffron Botanical Facial Oil",
    category: "Beauty",
    price: 3200,
    description:
      "Cold-pressed rosehip, Moroccan neroli blossom, and Kashmiri saffron infusion housed in UV-protective frosted amber glass to restore luminosity and calm skin.",
    image: "assets/images/prod-facial-oil.jpg",
    rating: 4.9,
    stock: 14,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 97,
    badge: "BESTSELLER"
  },
  {
    id: 16,
    name: "Wild Fig & Vetiver Eau de Parfum",
    category: "Beauty",
    price: 5400,
    description:
      "An intimate woody-botanical extrait opening with crushed green fig leaf, smoked vetiver root, and warm amber resin. Crowned with a hand-turned plum stone cap.",
    image: "assets/images/prod-perfume.jpg",
    rating: 4.8,
    stock: 8,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 90,
    badge: "NEW"
  },
  {
    id: 17,
    name: "Velvet Plum Mineral Lip Tint",
    category: "Beauty",
    price: 1450,
    description:
      "Buildable botanical lip and cheek balm enriched with kokum butter, wild plum oil, and pure mineral pigments in a refillable brushed brass vessel.",
    image: "assets/images/prod-lip-tint.jpg",
    rating: 4.6,
    stock: 18,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 82,
    badge: null
  },
  {
    id: 18,
    name: "Mineral Earth Eyeshadow Compact",
    category: "Beauty",
    price: 2250,
    originalPrice: 2750,
    description:
      "Silky talc-free mineral pigments in warm terracotta, ochre, and deep plum shades inside a mirrored travel compact.",
    image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
    rating: 4.7,
    stock: 10,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 78,
    badge: "SALE"
  },
  {
    id: 19,
    name: "Silk Rice Translucent Finishing Powder",
    category: "Beauty",
    price: 1950,
    description:
      "Micro-milled rice starch and chamomile veil that softly blurs texture while preserving natural skin radiance.",
    image: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
    rating: 4.7,
    stock: 16,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 73,
    badge: null
  },
  {
    id: 20,
    name: "Nocturne Amber & Patchouli Extrait",
    category: "Beauty",
    price: 6800,
    description:
      "Evening botanical fragrance layering blackcurrant bud, warm sandalwood, and dark rose absolute.",
    image: "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
    rating: 4.9,
    stock: 6,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 93,
    badge: "BESTSELLER"
  },
  {
    id: 21,
    name: "Tuberose & Jasmine Floral Mist",
    category: "Beauty",
    price: 4950,
    description:
      "Lush white floral eau de parfum distilled from night-blooming jasmine, rangoon creeper, and soft orris root.",
    image: "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp",
    rating: 4.8,
    stock: 9,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 86,
    badge: "NEW"
  },

  // ========================================================================
  // 4. LIFESTYLE (7 Products)
  // ========================================================================
  {
    id: 22,
    name: "Cedar & Bergamot Apothecary Candle",
    category: "Lifestyle",
    price: 1850,
    description:
      "Slow-burning pure soy and beeswax candle scented with Himalayan cedarwood, sun-warmed bergamot peel, and dried clove bud inside a reusable matte plum ceramic jar.",
    image: "assets/images/prod-soy-candle.jpg",
    rating: 4.9,
    stock: 15,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 94,
    badge: "BESTSELLER"
  },
  {
    id: 23,
    name: "Brass & Travertine Incense Holder",
    category: "Lifestyle",
    price: 2150,
    description:
      "Porous cream travertine catch-tray paired with a solid brushed brass stem cradle. Designed to anchor quiet evening rituals and diffuse aromatic smoke gracefully.",
    image: "assets/images/prod-incense-burner.jpg",
    rating: 4.7,
    stock: 11,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 84,
    badge: "NEW"
  },
  {
    id: 24,
    name: "Artisanal Acacia Serving Board",
    category: "Lifestyle",
    price: 1650,
    description:
      "Hand-oiled sustainably harvested acacia wood board for slow morning pastries, artisanal cheeses, and quiet tea service.",
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/chopping-board/1.webp",
    rating: 4.6,
    stock: 14,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 72,
    badge: null
  },
  {
    id: 25,
    name: "Fluted Atelier Ritual Tray",
    category: "Lifestyle",
    price: 1950,
    originalPrice: 2400,
    description:
      "Minimalist raised-rim serving and vanity tray crafted to organize morning pour-over vessels or apothecary bottles.",
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/tray/1.webp",
    rating: 4.8,
    stock: 10,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 75,
    badge: "SALE"
  },
  {
    id: 26,
    name: "Hand-Blown Botanical Carafe Glass",
    category: "Lifestyle",
    price: 1250,
    description:
      "Featherlight lead-free crystal tumbler with balanced proportions for chilled herbal infusions or bedside water.",
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/glass/1.webp",
    rating: 4.7,
    stock: 20,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 70,
    badge: null
  },
  {
    id: 27,
    name: "Stoneware Matte Coupe Plate Set",
    category: "Lifestyle",
    price: 2650,
    description:
      "Kiln-fired speckled stoneware dinnerware finished in a tactile satin glaze for calm, unhurried dining.",
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/plate/1.webp",
    rating: 4.8,
    stock: 9,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 80,
    badge: "NEW"
  },
  {
    id: 28,
    name: "Turned Timber Tea Cup Stand",
    category: "Lifestyle",
    price: 1490,
    description:
      "Compact counter-top stand turned from smooth natural hardwood to air-dry handmade ceramic mugs cleanly.",
    image: "https://cdn.dummyjson.com/product-images/kitchen-accessories/mug-tree-stand/1.webp",
    rating: 4.6,
    stock: 12,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 68,
    badge: null
  },

  // ========================================================================
  // 5. HOME DECOR (7 Products)
  // ========================================================================
  {
    id: 29,
    name: "Hand-Thrown Terracotta Fluted Vase",
    category: "Home Decor",
    price: 3600,
    description:
      "Wheel-thrown matte earthenware vessel with vertical architectural fluting in warm clay. Ideal for dried poppy pods, lunaria stems, or single-branch ikebana.",
    image: "assets/images/prod-fluted-vase.jpg",
    rating: 4.9,
    stock: 6,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 96,
    badge: "BESTSELLER"
  },
  {
    id: 30,
    name: "Washed Belgian Linen Heritage Throw",
    category: "Home Decor",
    price: 4200,
    description:
      "Heavyweight stone-washed flax blanket in warm oatmeal finished with a woven burnt-terracotta border stripe. Softens naturally with every wash.",
    image: "assets/images/prod-linen-throw.jpg",
    rating: 4.8,
    stock: 10,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 88,
    badge: "NEW"
  },
  {
    id: 31,
    name: "Warm Linen Shade Ambient Lamp",
    category: "Home Decor",
    price: 5200,
    description:
      "Sculptural bedside table lamp diffusing a soft amber evening glow through natural woven shade fabric.",
    image: "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp",
    rating: 4.9,
    stock: 7,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 90,
    badge: "BESTSELLER"
  },
  {
    id: 32,
    name: "Glazed Architectural Planter Pot",
    category: "Home Decor",
    price: 2350,
    originalPrice: 2800,
    description:
      "Low-profile stoneware planter with subtle drainage saucer designed for olive trees, ferns, and indoor botanicals.",
    image: "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/1.webp",
    rating: 4.7,
    stock: 13,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 77,
    badge: "SALE"
  },
  {
    id: 33,
    name: "Botanical Sculpted Foliage Vessel",
    category: "Home Decor",
    price: 2750,
    description:
      "Serene tabletop botanical accent curated to bring organic sculptural greenery to consoles and reading nooks.",
    image: "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/1.webp",
    rating: 4.6,
    stock: 11,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 71,
    badge: null
  },
  {
    id: 34,
    name: "Suspended Kinetic Shelf Sculpture",
    category: "Home Decor",
    price: 3100,
    description:
      "Balanced modern object accent celebrating quiet symmetry and warm metallic highlights on timber shelving.",
    image: "https://cdn.dummyjson.com/product-images/home-decoration/decoration-swing/1.webp",
    rating: 4.7,
    stock: 8,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 74,
    badge: "NEW"
  },
  {
    id: 35,
    name: "Cherrywood Atelier Bedside Pedestal",
    category: "Home Decor",
    price: 11800,
    description:
      "Heirloom-grade solid cherrywood nightstand with soft-close joinery and warm hand-rubbed satin beeswax polish.",
    image: "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
    rating: 4.9,
    stock: 4,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 85,
    badge: null
  },

  // ========================================================================
  // 6. FOOTWEAR (7 Products)
  // ========================================================================
  {
    id: 36,
    name: "Saddle Leather Woven Atelier Slides",
    category: "Footwear",
    price: 3450,
    description:
      "Hand-lasted vegetable-tanned leather slip-on slides with cushioned suede footbed and low stacked heel.",
    image: "https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/1.webp",
    rating: 4.8,
    stock: 12,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 89,
    badge: "NEW"
  },
  {
    id: 37,
    name: "Sculpted Kitten-Heel Evening Mules",
    category: "Footwear",
    price: 5600,
    description:
      "Pointed-toe architectural mules crafted in supple calf leather with a balanced tapered heel for all-evening comfort.",
    image: "https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/1.webp",
    rating: 4.9,
    stock: 8,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 92,
    badge: "BESTSELLER"
  },
  {
    id: 38,
    name: "Gilded Metallic Strappy Sandals",
    category: "Footwear",
    price: 4900,
    originalPrice: 5900,
    description:
      "Delicate brushed-gold leather ankle-wrap sandals designed to catch warm evening light with effortless poise.",
    image: "https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/1.webp",
    rating: 4.8,
    stock: 7,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 84,
    badge: "SALE"
  },
  {
    id: 39,
    name: "Sienna Suede Loafer Flats",
    category: "Footwear",
    price: 4250,
    description:
      "Supple unlined suede everyday flats featuring hand-stitched aprons and flexible natural crepe outsoles.",
    image: "https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/1.webp",
    rating: 4.7,
    stock: 10,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 78,
    badge: null
  },
  {
    id: 40,
    name: "Vermilion Silk-Satin Court Pumps",
    category: "Footwear",
    price: 5350,
    description:
      "Refined almond-toe pumps wrapped in rich vermilion satin with softly padded lambskin insoles.",
    image: "https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/1.webp",
    rating: 4.8,
    stock: 6,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    popularity: 83,
    badge: "NEW"
  },
  {
    id: 41,
    name: "Chalk & Terracotta Court Sneakers",
    category: "Footwear",
    price: 4800,
    description:
      "Minimalist low-top leather sneakers pairing off-white pebbled calfskin with warm terracotta heel accents.",
    image: "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp",
    rating: 4.8,
    stock: 14,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    popularity: 91,
    badge: "BESTSELLER"
  },
  {
    id: 42,
    name: "Heritage Suede Runner Trainers",
    category: "Footwear",
    price: 5150,
    originalPrice: 6200,
    description:
      "Lightweight suede and breathable textile runners crafted for cushioned daily city walks.",
    image: "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp",
    rating: 4.7,
    stock: 9,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    popularity: 80,
    badge: "SALE"
  }
];

/**
 * Format numeric price into Indian Rupees (₹).
 * @param {number} amount
 * @returns {string}
 */
function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Look up a product object by its numeric ID.
 * @param {number} productId
 * @returns {object|undefined}
 */
function getProductById(productId) {
  return SHOPORA_PRODUCTS.find((item) => item.id === Number(productId));
}
