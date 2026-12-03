/* =========================================================
   Popular_Outfits — Product & Category Data
   ========================================================= */

/* Image helper: uses picsum.photos seeds so links never break */
const img = (seed, w = 600, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

/* ---------- Categories ---------- */
const CATEGORIES = [
  {
    name: "Men's Clothing",
    tagline: "Everyday essentials, built to last",
    image: img('po-cat-men', 600, 420)
  },
  {
    name: "Women's Clothing",
    tagline: "Modern silhouettes, soft fabrics",
    image: img('po-cat-women', 600, 420)
  },
  {
    name: "Accessories",
    tagline: "The details that finish the look",
    image: img('po-cat-acc', 600, 420)
  },
  {
    name: "Kids' Clothing",
    tagline: "Playproof pieces for little ones",
    image: img('po-cat-kids', 600, 420)
  }
];

/* ---------- Products ---------- */
const PRODUCTS = [
  {
    id: 1,
    name: "Essential Crew Neck Tee",
    category: "Men's Clothing",
    subCategory: "T-Shirts",
    price: 34,
    originalPrice: 42,
    shortDescription: "Midweight organic cotton tee with a clean, true-to-size fit.",
    fullDescription:
      "The perfect everyday tee. Cut from 100% organic cotton jersey with a midweight 180 GSM hand-feel, it features a ribbed crew neckline, reinforced shoulder seams and a relaxed drape that holds its shape wash after wash. Pre-shrunk for minimal shrinkage.",
    material: "100% organic cotton, 180 GSM jersey",
    fit: "Relaxed",
    careInstructions: "Machine wash cold with like colours. Tumble dry low. Warm iron if needed.",
    origin: "Made in Portugal",
    pattern: "Solid",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Off White", hex: "#f2ede4" },
      { name: "Charcoal", hex: "#3a3a3a" },
      { name: "Burgundy", hex: "#7b2d3b" }
    ],
    image: img('po-tee-1'),
    thumbnails: [img('po-tee-1'), img('po-tee-2'), img('po-tee-3')],
    stock: 24,
    rating: 4.6
  },
  {
    id: 2,
    name: "Oxford Button-Down Shirt",
    category: "Men's Clothing",
    subCategory: "Shirts",
    price: 68,
    originalPrice: null,
    shortDescription: "Crisp cotton oxford with a versatile semi-spread collar.",
    fullDescription:
      "A wardrobe cornerstone. Woven from yarn-dyed cotton oxford for a soft yet structured finish, this shirt has a semi-spread collar, single-button cuffs and a curved hem that looks equally sharp tucked or loose.",
    material: "100% cotton oxford, 140 GSM",
    fit: "Regular",
    careInstructions: "Machine wash cold. Hang dry. Iron on medium heat.",
    origin: "Made in Turkey",
    pattern: "Solid weave",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sky", hex: "#b9cfe4" },
      { name: "White", hex: "#ffffff" },
      { name: "Navy", hex: "#22304a" }
    ],
    image: img('po-shirt-1'),
    thumbnails: [img('po-shirt-1'), img('po-shirt-2'), img('po-shirt-3')],
    stock: 16,
    rating: 4.7
  },
  {
    id: 3,
    name: "Pleated Twill Trousers",
    category: "Men's Clothing",
    subCategory: "Trousers",
    price: 118,
    originalPrice: null,
    shortDescription: "Wide-leg cotton twill trousers with double front pleats.",
    fullDescription:
      "Cut from substantial cotton twill, these trousers sit high on the waist with double front pleats for an elegant drape. Finished with side pockets, a concealed hook closure and a wide, straight leg.",
    material: "98% cotton twill, 2% elastane",
    fit: "Wide leg, high rise",
    careInstructions: "Machine wash cold. Do not bleach. Line dry. Iron on medium.",
    origin: "Made in Portugal",
    pattern: "Solid",
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Stone", hex: "#c9c0b1" },
      { name: "Black", hex: "#1b1b1b" }
    ],
    image: img('po-trouser-1'),
    thumbnails: [img('po-trouser-1'), img('po-trouser-2'), img('po-trouser-3')],
    stock: 9,
    rating: 4.4
  },
  {
    id: 4,
    name: "Wool Overshirt Jacket",
    category: "Men's Clothing",
    subCategory: "Jackets",
    price: 148,
    originalPrice: 185,
    shortDescription: "Recycled wool overshirt with snap buttons and chest pockets.",
    fullDescription:
      "A versatile layering piece for cooler days. Made from a brushed recycled wool blend, it has a pointed collar, two chest pockets and a snap-button placket. Fully lined for comfort and warmth.",
    material: "70% recycled wool, 30% polyamide; viscose lining",
    fit: "Regular",
    careInstructions: "Dry clean only.",
    origin: "Made in Italy",
    pattern: "Solid",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Camel", hex: "#b98b58" },
      { name: "Forest", hex: "#2f4536" }
    ],
    image: img('po-jacket-1'),
    thumbnails: [img('po-jacket-1'), img('po-jacket-2'), img('po-jacket-3')],
    stock: 6,
    rating: 4.8
  },
  {
    id: 5,
    name: "Merino Crew Sweater",
    category: "Men's Clothing",
    subCategory: "Knitwear",
    price: 92,
    originalPrice: null,
    shortDescription: "Fine merino crew neck with ribbed cuffs and hem.",
    fullDescription:
      "Knitted from extra-fine merino wool that regulates temperature and resists odour. The crew neckline, cuffs and hem are ribbed for a neat finish, and the fabric is lightweight enough to layer under a jacket.",
    material: "100% extra-fine merino wool",
    fit: "Regular",
    careInstructions: "Hand wash cold or dry clean. Dry flat.",
    origin: "Made in Scotland",
    pattern: "Solid knit",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Oat", hex: "#ded3c0" },
      { name: "Burgundy", hex: "#7b2d3b" },
      { name: "Slate", hex: "#5b6670" }
    ],
    image: img('po-knit-1'),
    thumbnails: [img('po-knit-1'), img('po-knit-2'), img('po-knit-3')],
    stock: 12,
    rating: 4.7
  },
  {
    id: 6,
    name: "Ribbed Cotton Top",
    category: "Women's Clothing",
    subCategory: "Tops",
    price: 42,
    originalPrice: null,
    shortDescription: "Stretch ribbed top with a flattering square neckline.",
    fullDescription:
      "A smooth, stretchy rib knit that hugs the body without clinging. The square neckline and cropped length make it an easy pairing with high-rise trousers or skirts.",
    material: "95% cotton, 5% elastane rib",
    fit: "Slim",
    careInstructions: "Machine wash cold, gentle cycle. Dry flat.",
    origin: "Made in Portugal",
    pattern: "Ribbed",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory", hex: "#f4f0e9" },
      { name: "Olive", hex: "#6b6b45" },
      { name: "Black", hex: "#1b1b1b" }
    ],
    image: img('po-top-1'),
    thumbnails: [img('po-top-1'), img('po-top-2'), img('po-top-3')],
    stock: 30,
    rating: 4.5
  },
  {
    id: 7,
    name: "Linen Midi Dress",
    category: "Women's Clothing",
    subCategory: "Dresses",
    price: 128,
    originalPrice: 155,
    shortDescription: "Breezy washed linen midi dress with adjustable straps.",
    fullDescription:
      "Cut from breathable washed linen, this midi dress has adjustable straps, a softly gathered bodice and side pockets. The relaxed A-line silhouette is designed to move with you on warm days.",
    material: "100% washed European linen",
    fit: "Relaxed A-line",
    careInstructions: "Machine wash cold. Line dry. Warm iron.",
    origin: "Made in Lithuania",
    pattern: "Solid",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sand", hex: "#e2d4bd" },
      { name: "Terracotta", hex: "#b56a4c" }
    ],
    image: img('po-dress-1'),
    thumbnails: [img('po-dress-1'), img('po-dress-2'), img('po-dress-3')],
    stock: 8,
    rating: 4.9
  },
  {
    id: 8,
    name: "Wide-Leg Tailored Trousers",
    category: "Women's Clothing",
    subCategory: "Trousers",
    price: 110,
    originalPrice: null,
    shortDescription: "Fluid wide-leg trousers with a pressed front crease.",
    fullDescription:
      "Tailored from a fluid viscose-blend fabric, these trousers have a high waist, a pressed front crease and a sweeping wide leg. Side pockets and a hidden zip closure keep the line clean.",
    material: "68% viscose, 30% polyester, 2% elastane",
    fit: "High rise, wide leg",
    careInstructions: "Dry clean or hand wash cold. Hang dry.",
    origin: "Made in Turkey",
    pattern: "Solid",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Black", hex: "#1b1b1b" },
      { name: "Taupe", hex: "#a89b8c" }
    ],
    image: img('po-wtrouser-1'),
    thumbnails: [img('po-wtrouser-1'), img('po-wtrouser-2'), img('po-wtrouser-3')],
    stock: 14,
    rating: 4.3
  },
  {
    id: 9,
    name: "Cropped Denim Jacket",
    category: "Women's Clothing",
    subCategory: "Jackets",
    price: 135,
    originalPrice: null,
    shortDescription: "Boxy cropped denim jacket in rigid mid-wash cotton.",
    fullDescription:
      "A modern take on a classic. Cut from rigid cotton denim in a mid-blue wash, this jacket has a boxy cropped fit, buttoned chest pockets and an adjustable back tab for shaping.",
    material: "100% cotton denim, 11 oz",
    fit: "Boxy, cropped",
    careInstructions: "Machine wash cold inside out. Line dry.",
    origin: "Made in Portugal",
    pattern: "Denim",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Mid Wash", hex: "#7d94ad" },
      { name: "Ecru", hex: "#e8e2d5" }
    ],
    image: img('po-djacket-1'),
    thumbnails: [img('po-djacket-1'), img('po-djacket-2'), img('po-djacket-3')],
    stock: 11,
    rating: 4.6
  },
  {
    id: 10,
    name: "Cashmere Blend Cardigan",
    category: "Women's Clothing",
    subCategory: "Knitwear",
    price: 168,
    originalPrice: 210,
    shortDescription: "Soft cashmere-blend cardigan with horn buttons.",
    fullDescription:
      "An everyday luxury layer. Knitted from a cashmere-wool blend with a gentle halo, it has a relaxed fit, ribbed trims and natural horn buttons. Layer over a tee or wear alone.",
    material: "60% wool, 30% cashmere, 10% polyamide",
    fit: "Relaxed",
    careInstructions: "Hand wash cold or dry clean. Dry flat.",
    origin: "Made in Scotland",
    pattern: "Solid knit",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#f1e9da" },
      { name: "Rose", hex: "#c9a0a4" }
    ],
    image: img('po-cardigan-1'),
    thumbnails: [img('po-cardigan-1'), img('po-cardigan-2'), img('po-cardigan-3')],
    stock: 5,
    rating: 4.8
  },
  {
    id: 11,
    name: "Canvas Everyday Tote",
    category: "Accessories",
    subCategory: "Bags",
    price: 45,
    originalPrice: null,
    shortDescription: "Heavy canvas tote with leather handles and inner pocket.",
    fullDescription:
      "A sturdy carry-all in heavyweight cotton canvas with vegetable-tanned leather handles. Includes an interior slip pocket for keys and phone, and a flat base so it stands upright.",
    material: "18 oz cotton canvas, leather handles",
    fit: "One size (38 × 36 × 12 cm)",
    careInstructions: "Spot clean with a damp cloth. Do not machine wash.",
    origin: "Made in India",
    pattern: "Solid",
    sizes: ["One Size"],
    colors: [
      { name: "Natural", hex: "#e3dccd" },
      { name: "Black", hex: "#1b1b1b" }
    ],
    image: img('po-tote-1'),
    thumbnails: [img('po-tote-1'), img('po-tote-2'), img('po-tote-3')],
    stock: 40,
    rating: 4.7
  },
  {
    id: 12,
    name: "Wool Baseball Cap",
    category: "Accessories",
    subCategory: "Caps",
    price: 32,
    originalPrice: null,
    shortDescription: "Structured wool cap with an adjustable leather strap.",
    fullDescription:
      "A six-panel cap in brushed wool with a structured front and a curved brim. The adjustable leather strap at the back gives a comfortable fit for most head sizes.",
    material: "80% wool, 20% polyester; leather strap",
    fit: "Adjustable (55–60 cm)",
    careInstructions: "Spot clean only.",
    origin: "Made in Portugal",
    pattern: "Solid",
    sizes: ["One Size"],
    colors: [
      { name: "Charcoal", hex: "#3a3a3a" },
      { name: "Camel", hex: "#b98b58" }
    ],
    image: img('po-cap-1'),
    thumbnails: [img('po-cap-1'), img('po-cap-2'), img('po-cap-3')],
    stock: 22,
    rating: 4.4
  },
  {
    id: 13,
    name: "Full-Grain Leather Belt",
    category: "Accessories",
    subCategory: "Belts",
    price: 55,
    originalPrice: 70,
    shortDescription: "Full-grain leather belt with a brushed brass buckle.",
    fullDescription:
      "Cut from a single piece of full-grain leather that develops a rich patina over time. Finished with hand-painted edges and a brushed brass buckle. 3.5 cm width.",
    material: "Full-grain leather, brass buckle",
    fit: "Sizes 30–40 (3.5 cm width)",
    careInstructions: "Wipe with a soft dry cloth. Condition occasionally.",
    origin: "Made in Spain",
    pattern: "Solid",
    sizes: ["30", "32", "34", "36", "38", "40"],
    colors: [
      { name: "Tan", hex: "#a8763f" },
      { name: "Black", hex: "#1b1b1b" }
    ],
    image: img('po-belt-1'),
    thumbnails: [img('po-belt-1'), img('po-belt-2'), img('po-belt-3')],
    stock: 18,
    rating: 4.6
  },
  {
    id: 14,
    name: "Kids' Cotton Tee",
    category: "Kids' Clothing",
    subCategory: "T-shirts",
    price: 22,
    originalPrice: null,
    shortDescription: "Soft organic cotton tee made for everyday play.",
    fullDescription:
      "A gentle, breathable tee in 100% organic cotton with a tagless neck label to avoid irritation. Reinforced neck seams stand up to repeated washing and playground wear.",
    material: "100% organic cotton, 160 GSM",
    fit: "Regular",
    careInstructions: "Machine wash cold. Tumble dry low.",
    origin: "Made in Portugal",
    pattern: "Solid",
    sizes: ["2Y", "3Y", "4Y", "6Y", "8Y"],
    colors: [
      { name: "Butter", hex: "#f0dfa8" },
      { name: "Sky", hex: "#b9cfe4" },
      { name: "Coral", hex: "#e2907f" }
    ],
    image: img('po-ktee-1'),
    thumbnails: [img('po-ktee-1'), img('po-ktee-2'), img('po-ktee-3')],
    stock: 35,
    rating: 4.8
  },
  {
    id: 15,
    name: "Kids' Summer Dress",
    category: "Kids' Clothing",
    subCategory: "Dresses",
    price: 38,
    originalPrice: 46,
    shortDescription: "Lightweight cotton dress with a smocked bodice.",
    fullDescription:
      "A breezy summer dress in soft cotton voile with a smocked bodice and flutter sleeves. Easy to pull on and comfortable for all-day wear.",
    material: "100% cotton voile",
    fit: "Relaxed",
    careInstructions: "Machine wash cold, gentle cycle. Line dry.",
    origin: "Made in India",
    pattern: "Floral print",
    sizes: ["2Y", "3Y", "4Y", "6Y", "8Y"],
    colors: [
      { name: "Blossom", hex: "#e7b4bb" },
      { name: "Meadow", hex: "#a9c4a0" }
    ],
    image: img('po-kdress-1'),
    thumbnails: [img('po-kdress-1'), img('po-kdress-2'), img('po-kdress-3')],
    stock: 20,
    rating: 4.7
  }
];