// =============================================================
//  International Catering — site content (single source of truth)
//  Content derived from intl.com.sg. Menu dish lists are
//  representative samples for layout; swap with live menus.
// =============================================================

export const company = {
  name: 'International Catering',
  shortName: 'INTL Catering',
  tagline: 'Great Food, Thoughtful Service',
  established: 2000,
  yearsLabel: '25+ Years',
  founder: 'Ms. Jessie Tan',
  founderRole: 'Founder & Managing Director',
  blurb:
    'Halal-certified buffet and event catering in Singapore. From intimate gatherings to ballroom celebrations, we cook with heart and serve with care.',
  mission:
    'To make every occasion memorable through honest food, warm hospitality and thoughtful service — at a price that stays within reach.',
}

export const contact = {
  phone: '(65) 6289 8369',
  phoneHref: 'tel:+6562898369',
  whatsapp: '(65) 6289 8369',
  whatsappHref: 'https://wa.me/6562898369',
  email: 'sales@intl.com.sg',
  emailHref: 'mailto:sales@intl.com.sg',
  address: '171 Kampong Ampat, #03-12 KA Food Link, Singapore 368330',
  addressShort: '171 Kampong Ampat, #03-12 KA Food Link',
  postal: 'Singapore 368330',
  hours: [
    { day: 'Monday – Friday', time: '9:00am – 6:00pm' },
    { day: 'Saturday', time: '9:00am – 1:00pm' },
    { day: 'Sunday & PH', time: 'By appointment' },
  ],
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=KA+Food+Link+171+Kampong+Ampat+Singapore+368330',
}

export const social = [
  { name: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { name: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { name: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' },
]

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menus', to: '/menu' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Journal', to: '/articles' },
  { label: 'Contact', to: '/contact' },
]

// ---- Hero imagery (Unsplash CDN, with graceful fallback in <Img/>) ----
export const images = {
  heroPrimary:
    'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1600&q=80',
  heroSpread:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80',
  wedding:
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80',
  plating:
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80',
  buffet: '/assets/images/sq-05.png', // real buffet spread from intl.com.sg
  canape:
    'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1200&q=80',
  chef: '/assets/images/hero-wide.png', // real service-crew photo from intl.com.sg
  tray: '/assets/images/vertical-01.png', // real food tray from intl.com.sg
  staffWide: '/assets/images/hero-wide.png',
  table:
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80',
  founder:
    'https://images.unsplash.com/photo-1583394293214-28a5b42b48b6?auto=format&fit=crop&w=1000&q=80',
  dessert:
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80',
  corporate:
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
  ingredients:
    'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1200&q=80',
  service:
    'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80',
  kuih:
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80',
}

// Hero background slideshow — appetizing buffet spreads that crossfade with a slow Ken Burns pan.
export const heroSlides = [
  images.heroPrimary,
  images.buffet, // real buffet spread from intl.com.sg
  images.heroSpread,
  images.table,
]

// ---- Headline stats ----
export const stats = [
  { value: 25, suffix: '+', label: 'Years of Hospitality' },
  { value: 10000, suffix: '+', label: 'Events Catered', compact: true },
  { value: 28, suffix: '', label: 'Curated Menus' },
  { value: 100, suffix: '%', label: 'Halal Certified' },
]

// ---- Trust badges ----
export const certifications = [
  { name: 'MUIS Halal Certified', detail: 'Fully Halal kitchen & supply chain' },
  { name: 'ISO 22000', detail: 'Food safety management certified' },
  { name: 'Since 2000', detail: 'Two decades of trusted service' },
  { name: 'HACCP Practices', detail: 'Hazard control at every stage' },
]

// ---- Why choose us ----
export const promises = [
  {
    icon: 'leaf',
    title: 'Freshly Cooked',
    text: 'Prepared the same day in our central kitchen and delivered hot — never reheated, never frozen.',
  },
  {
    icon: 'shield',
    title: 'Halal & Certified',
    text: 'MUIS Halal and ISO 22000 certified, so every guest can dine with complete confidence.',
  },
  {
    icon: 'sparkle',
    title: 'Thoughtful Service',
    text: 'Punctual delivery, elegant setups and friendly crew who treat your guests as their own.',
  },
  {
    icon: 'tag',
    title: 'Honest Pricing',
    text: 'Menus customised to your budget without cutting corners on portion or quality.',
  },
]

// ---- Event types / services ----
export const services = [
  {
    slug: 'weddings',
    title: 'Weddings & ROMs',
    short: 'Beautifully served celebrations',
    text: 'Sit-down dinners, ballroom buffets and intimate ROM receptions styled to make your day unforgettable.',
    image: images.wedding,
  },
  {
    slug: 'corporate',
    title: 'Corporate & Seminars',
    short: 'Dependable, professional catering',
    text: 'Conferences, D&Ds, product launches and office functions delivered on time, every time.',
    image: images.corporate,
  },
  {
    slug: 'tea-receptions',
    title: 'Tea Receptions',
    short: 'Canapés & cocktail elegance',
    text: 'Stand-up receptions with finger food, canapés and live stations for relaxed mingling.',
    image: images.canape,
  },
  {
    slug: 'private',
    title: 'Private Celebrations',
    short: 'Birthdays, showers & housewarmings',
    text: 'Warm, generous spreads for the moments that matter most with family and friends.',
    image: images.table,
  },
  {
    slug: 'bento',
    title: 'Bento & Packet Meals',
    short: 'Individually packed, fuss-free',
    text: 'Hygienically packed bento sets and packet meals — ideal for distributed or hybrid events.',
    image: images.plating,
  },
  {
    slug: 'custom',
    title: 'Custom Menu Design',
    short: 'Built around your occasion',
    text: 'Tell us your theme, dietary needs and budget — we design a menu made just for you.',
    image: images.ingredients,
  },
]

// =============================================================
//  MENUS
// =============================================================
// ---- Limited-time offer: National Day celebration menu ----
// `lto: true` pins it to the front of the category nav and gives the pill its
// flag-medallion treatment. Also featured on the /national-day landing page.
// Price confirmed at $18.80/pax (2026-08-02).
export const ltoNationalDay = {
  slug: 'lto-national-day',
  name: 'LTO - National Day',
  heading: 'National Day Celebration Menu',
  lto: true,
  count: 1,
  priceFrom: 'From $18.80 / pax',
  pax: 'Min. 30 pax',
  tagline: 'Limited time · SG61 special',
  description:
    'A one-menu salute to the nation — ten celebratory courses from Imperial Peking Duck crepes to premium Nyonya kueh. Halal-certified, cooked the same day and delivered ready to serve at offices, community events and every August gathering in between.',
  image: images.tray,
  sampleMenu: {
    title: 'National Day Menu — what’s included',
    sections: [
      { group: 'Canapé', items: ['Imperial Peking Duck Crepe with Hoisin Glaze'] },
      { group: 'Rice', items: ['Wholegrain Yang Chow Fried Rice'] },
      { group: 'Noodle', items: ['Braised Ee Fu Noodles with Mushroom'] },
      { group: 'Poultry', items: ['Signature Chicken Rendang'] },
      { group: 'Fish', items: ['Signature Golden Fragrant Fish Fillet'] },
      { group: 'Seafood', items: ['Stir-Fried Sea Cucumber with Mushroom and Pacific Clam'] },
      { group: 'Beancurd', items: ['Medallion Egg Beancurd with Chilli Crab Sauce'] },
      { group: 'Side Dish', items: ['Crispy Platter (Potato Samosa, Spring Roll, 5-Spice Chicken Roll)'] },
      { group: 'Vegetable', items: ['Italian Ratatouille Vegetables with Herb'] },
      { group: 'Dessert', items: ['Premium Nyonya Kueh'] },
    ],
  },
}

// ---- Lunar 7th Month buffet menus (campaign page /lunar-7th-month) ----
// Transcribed verbatim from the client's official PDF ("International Lunar
// 7th Month Menu"): four choose-1-per-category menus, 兴旺发 series.
const lunarChargesAB = [
  'Full buffet setup with disposable wares, serviette & disposal bag',
  'Buffet delivery charge: $80 ($87.20 w/GST)',
  'Free delivery for orders above 60 pax',
]
const lunarChargesCD = [...lunarChargesAB, 'Mini buffet delivery charge: $50 ($54.50 w/GST)']
const lunarComplimentary = [
  'Complimentary steamed fragrant jasmine rice',
  'Choice of 1 cordial beverage — Fruit Punch, Peach Muscat or Grapefruit Pomelo',
]

export const lunarMenus = {
  chinese: '兴旺发',
  menus: [
    {
      key: 'a',
      name: 'Menu A',
      courses: 8,
      setup: 'Buffet setup · min 30 pax',
      price: '$12.80',
      priceGst: '$13.95 w/GST',
      charges: lunarChargesAB,
      complimentaryTitle: 'Complimentary with every order',
      complimentary: lunarComplimentary,
      categories: [
        { name: 'Rice', options: ['Thai Pineapple Fried Rice', 'Yong Chow Fried Rice', 'Buttered Rice with Corn', 'Oriental Fried Rice'] },
        { name: 'Noodle', options: ['Fried Mee Siam Dry', 'Braised Ee Fu Noodle', 'Fried HK Noodle', 'Sin Chow Bee Hoon'] },
        { name: 'Chicken', options: ['Curry Chicken with Potatoes', 'Crispy Roasted Chicken', 'Chicken Cutlet with Thai Sauce', 'Black Pepper Chicken'] },
        { name: 'Fish', options: ['Sweet & Sour Fish Fillet', 'Crispy Fish Fillet with Mango Salsa', 'Oat Cereal Fish Fillet', 'Creamy Butter Fish Fillet'] },
        { name: 'Vegetable', options: ['Nyonya Chap Chye', 'Stir Fry Seasonal Greens', 'Lo Han Vegetables', 'Stir Fry Cauliflower with Carrot'] },
        { name: 'Beancurd', options: ['Braised Beancurd with Veggies', 'Golden Beancurd with Thai Dressing', 'Cheese Tofu', 'Cereal Oat Egg Tofu'] },
        { name: 'Side Dish', options: ['Chicken Seaweed Roll', 'Fried Fish Finger with Tartar Dip', 'Spring Roll', 'Chicken Ngoh Hiang'] },
        { name: 'Dessert', options: ['Honey Sea Coconut with Lemon', 'Cheng Tng (Hot/Cold)', 'Green Bean Soup', 'Chilled Honeydew Sago'] },
      ],
    },
    {
      key: 'b',
      name: 'Menu B',
      courses: 9,
      setup: 'Buffet setup · min 30 pax',
      price: '$15.80',
      priceGst: '$17.22 w/GST',
      charges: lunarChargesAB,
      complimentaryTitle: 'Complimentary with every order',
      complimentary: lunarComplimentary,
      categories: [
        { name: 'Rice', options: ['Tomyum Fried Rice', 'Fried Rice with Chinese Sausage', 'Egg Fried Rice with Silver Fish', 'Taro Rice with Dried Shrimp'] },
        { name: 'Noodle', options: ['Fried Egg Noodle', 'Singapore Style Bee Hoon', 'Fried Hokkien Noodle', 'Mee Goreng'] },
        { name: 'Chicken', options: ['Signature Chicken Rendang', 'Hong Kong Roasted Chicken', 'Teriyaki Glazed Chicken', 'Chicken Cutlet with Thai Sauce'] },
        { name: 'Fish', options: ['Sweet & Sour Fish Fillet', 'Crispy Fish Fillet with Mango Salsa', 'Oat Cereal Fish Fillet', 'Breaded Fish Fillet with Orange Sauce'] },
        { name: 'Vegetable', options: ['Nyonya Chap Chye', 'Curry Vegetables', 'Wok Fried Celery with Mushroom', 'Broccoli & Cauliflower Medley'] },
        { name: 'Beancurd', options: ['Braised Beancurd with Veggies', 'Medallion Beancurd with Chili Crab Sauce', 'Salt & Pepper Style Beancurd', 'Beancurd with Mushroom'] },
        { name: 'Side Dish', options: ['Chicken Wanton', 'Fried Fish Finger with Tartar Dip', 'Steamed Chicken Siew Mai', 'Supreme Sotong Ball'] },
        { name: 'Prawn', options: ['Thai Style Prawn', 'Prawn with Black Pepper', 'Butter Garlic Prawn', 'Cereal Oat Prawn'] },
        { name: 'Dessert', options: ['Honey Sea Coconut with Lemon', 'Grass Jelly with Longan', 'Red Bean with Lotus Seed', 'Watermelon & Honeydew Sago'] },
      ],
    },
    {
      key: 'c',
      name: 'Menu C',
      courses: 10,
      setup: 'Mini buffet 10–20 pax · buffet setup 30 pax',
      price: '$18.80',
      priceGst: '$20.49 w/GST',
      charges: lunarChargesCD,
      complimentaryTitle: 'Exclusive for buffet with setup only',
      complimentary: lunarComplimentary,
      categories: [
        { name: 'Rice', options: ['Olive Fried Rice with Cashew Nuts & Raisins', 'Seafood Fried Rice', 'Oriental Fried Rice with Silver Fish', 'Olive Fried Rice with Chicken Ham'] },
        { name: 'Noodle', options: ['Wok Fried Kway Teow', 'Seafood Fried Noodle', 'Oriental Fried Bee Hoon', 'Dry Laksa with Shrimp & Taupok'] },
        { name: 'Chicken', options: ['Hong Kong Roasted Chicken', 'Chicken with Dried Chili and Almond Flakes', 'Prawn Paste Fried Chicken', 'Chicken with Mango Salsa'] },
        { name: 'Fish', options: ['Sweet & Sour Snapper Fillet with Lychee', 'Miso Teriyaki Snapper Fillet', 'Flossy Butter Snapper Fillet', 'Nyonya Style Assam Snapper Fillet'] },
        { name: 'Vegetable', options: ['Nyonya Chap Chye', 'Asparagus with Mushroom', 'Celery with Mushroom', 'Broccoli & Squash Medley'] },
        { name: 'Beancurd', options: ['Braised Beancurd with Assorted Vegetables', 'Medallion Beancurd with Chili Crab Sauce', 'Cereal Oat Cream Beancurd', 'Seafood Tofu with Cheese Sauce'] },
        { name: 'Side Dish', options: ['Chicken Ngoh Hiang', 'Fish Finger with Tartar Sauce', 'Steamed Chicken Siew Mai', 'Pan Fried Gyoza'] },
        { name: 'Prawn', options: ['Honey Glazed Prawn', 'Prawn with Black Pepper', 'Salted Egg Prawn with Curry Leaf', 'Prawn with Shrimp Lemon'] },
        { name: 'Meat', options: ['Mutton & Chicken Satay', 'Braised Duck with Dang Gui', 'Mini Chicken Kebab Skewer', 'Fragrant Roasted Duck'] },
        { name: 'Dessert', options: ['Pulut Hitam', 'Cheng Tng (Hot/Cold)', 'Yam Paste with Gingko Nuts', 'Watermelon & Honeydew Sago'] },
      ],
    },
    {
      key: 'd',
      name: 'Menu D',
      courses: 10,
      setup: 'Mini buffet 10–20 pax · buffet setup 30 pax',
      price: '$21.80',
      priceGst: '$23.76 w/GST',
      charges: lunarChargesCD,
      complimentaryTitle: 'Exclusive for buffet with setup only',
      complimentary: lunarComplimentary,
      categories: [
        { name: 'Rice', options: ['Shanghai Fried Rice', 'Egg Fried Rice with Crabmeat', 'Seafood Fried Rice topped with Tobiko', 'Garlic Fried Rice with Scallop'] },
        { name: 'Noodle', options: ['International Fried Noodle', 'Seafood Tom Yum Bee Hoon', 'Seafood Fried Mee Siam', 'Wok Fried Mee Tai Mak'] },
        { name: 'Chicken', options: ['Hong Kong Roasted Chicken', 'Teriyaki Glazed Chicken', 'Chicken with Sesame Oil', 'Fragrant Chicken with Thai Basil'] },
        { name: 'Fish', options: ['Sweet & Sour Seabass Fillet with Lychee', 'Salmon Fillet with Mango Salsa', 'HK Style Steamed Seabass Fillet', 'Salmon Fillet with Miso Teriyaki'] },
        { name: 'Vegetable', options: ['Braised Nyonya Chap Chye', 'Jade Vegetables with Oyster Sauce', 'Asparagus with Mushroom', 'Zucchini & Butternut Squash'] },
        { name: 'Beancurd', options: ['Braised Beancurd with Veggies', 'Medallion Beancurd with Chili Crab Sauce', 'Beancurd with Crabmeat Sauce', 'Braised Beancurd with Assorted Mushroom'] },
        { name: 'Side Dish', options: ['Scallop Yam Basket', 'Chicken Ngoh Hiang', 'Lychee Shrimp Croquette', 'Steamed Chicken Siew Mai', 'Har Gao (Prawn Dumpling)'] },
        { name: 'Prawn', options: ['Signature Prawn with Chili Crab Sauce', 'Prawn with Kam Heong Style', 'Thai Style Baked King Prawn', 'Cereal Oat Prawn with Curry Leaf'] },
        { name: 'Meat', options: ['Mutton Rendang', 'Braised Duck with Sea Cucumber', 'Yakitori Chicken with Bell Pepper', 'Crispy Roasted Duck'] },
        { name: 'Dessert', options: ['Bobo Cha Cha', 'Cheng Tng (Hot/Cold)', 'Yam Paste w/Gingko Nuts', 'Almond Cream with Hasima & Gingko Nuts'] },
      ],
    },
  ],
}

// ---- Lunar 7th Month side orders (campaign page /lunar-7th-month) ----
// Seasonal add-ons ordered alongside any menu, priced per bird / per kg.
// Dishes, prices and photos come from the client's official PDF
// ("Lunar 7th Month Menu Add Ons"). GST figures are as printed there.
export const lunarSideOrders = {
  title: 'Lunar 7th Month Side Orders',
  groups: [
    {
      key: 'chicken',
      name: 'Chicken',
      unitPrice: '$28.00 per bird',
      unitPriceGst: '$30.52 w/GST',
      image: '/assets/images/lunar7/chicken.jpg',
      dishes: [{ name: 'Roasted Chicken' }, { name: 'Sesame Garlic Chicken' }],
    },
    {
      key: 'duck',
      name: 'Duck',
      unitPrice: 'From $32.00 per bird',
      unitPriceGst: 'from $34.88 w/GST',
      image: '/assets/images/lunar7/duck.jpg',
      dishes: [
        { name: 'Roasted Duck', price: '$32.00 · $34.88 w/GST' },
        { name: 'Pi Pa Duck', price: '$35.00 · $38.15 w/GST' },
        { name: 'Braised Duck with Sea Cucumber', price: '$38.00 · $41.42 w/GST' },
      ],
    },
    {
      key: 'prawn',
      name: 'Big Prawn',
      unitPrice: '$40.00 per kg',
      unitPriceGst: '$43.60 w/GST',
      image: '/assets/images/lunar7/prawn.jpg',
      dishes: [
        { name: 'Prawn with Signature Chilli Crab Sauce' },
        { name: 'Flossy Butter Prawn' },
        { name: 'Fragrant Black Pepper Prawn' },
        { name: 'Wok-fried Prawn with Soy Garlic' },
      ],
    },
    {
      key: 'fish',
      name: 'Fish',
      unitPrice: '$38.00',
      unitPriceGst: '$41.42 w/GST',
      image: '/assets/images/lunar7/fish.jpg',
      dishes: [
        { name: 'Fried Grouper Fish with Ginger' },
        { name: 'Fried Seabass Fish with Premium Soy Sauce' },
        { name: 'Sweet & Sour Seabass Fish with Lychee' },
      ],
    },
  ],
}

export const menuCategories = [
  ltoNationalDay,
  {
    slug: 'deluxe-buffet',
    name: 'Deluxe Buffet',
    count: 6,
    priceFrom: 'From $22.80 / pax',
    pax: 'Min. 30 pax',
    tagline: 'Our signature spread',
    description:
      'A generous, multi-course buffet of premium mains, sides and desserts — our most-loved selection for weddings and milestone events.',
    image: images.buffet,
    sampleMenu: {
      title: 'Deluxe Menu A — sample',
      sections: [
        {
          group: 'Appetiser',
          items: ['Garden Greens with Thousand Island', 'Achar Rampai', 'Keropok & Emping'],
        },
        {
          group: 'Mains',
          items: [
            'Nasi Briyani Gam',
            'Beef Rendang Tok',
            'Ayam Masak Merah',
            'Sweet & Sour Fish Fillet',
            'Sambal Goreng Pengantin',
          ],
        },
        {
          group: 'Sides & Noodles',
          items: ['Mee Goreng Mamak', 'Sayur Lodeh', 'Begedil'],
        },
        {
          group: 'Dessert',
          items: ['Bubur Cha Cha', 'Fresh Cut Fruits', 'Assorted Nyonya Kuih'],
        },
      ],
    },
  },
  {
    slug: 'value-buffet',
    name: 'Value Buffet',
    count: 4,
    priceFrom: 'From $13.80 / pax',
    pax: 'Min. 30 pax',
    tagline: 'Crowd-pleasing & affordable',
    description:
      'All the warmth of a home-style spread at a friendly price — perfect for community, office and family gatherings.',
    image: images.heroSpread,
    sampleMenu: {
      title: 'Value Menu 1 — sample',
      sections: [
        { group: 'Rice', items: ['Steamed Fragrant Rice', 'Vegetable Fried Rice'] },
        {
          group: 'Mains',
          items: ['Curry Chicken', 'Sweet & Sour Fish', 'Sambal Long Beans', 'Mixed Vegetables'],
        },
        { group: 'Noodles', items: ['Mee Goreng', 'Bee Hoon Goreng'] },
        { group: 'Dessert', items: ['Seasonal Fruit Platter', 'Kuih of the Day'] },
      ],
    },
  },
  {
    slug: 'tea-reception',
    name: 'Tea Reception',
    count: 5,
    priceFrom: 'From $11.80 / pax',
    pax: 'Min. 30 pax',
    tagline: 'Light bites & sweet treats',
    description:
      'A relaxed selection of savoury bites, pastries and local kuih to keep conversation flowing at receptions and breaks.',
    image: images.canape,
    sampleMenu: {
      title: 'Tea Reception 2 — sample',
      sections: [
        { group: 'Savoury', items: ['Curry Puff', 'Chicken Samosa', 'Mini Roti John', 'Pizza Slices'] },
        { group: 'Sweet', items: ['Butter Cake', 'Kuih Lapis', 'Ondeh-Ondeh', 'Cream Puff'] },
        { group: 'Beverage', items: ['Hot Coffee & Tea', 'Cordial / Fruit Punch'] },
      ],
    },
  },
  {
    slug: 'ballroom-dinner',
    name: 'Ballroom Dinner',
    count: 3,
    priceFrom: 'From $38.00 / pax',
    pax: 'Min. 100 pax',
    tagline: 'Grand sit-down dining',
    description:
      'Elegant plated or lavish buffet dinners for hotels and ballrooms, complete with full service crew and styling.',
    image: images.table,
    sampleMenu: {
      title: 'Ballroom Dinner — sample',
      sections: [
        { group: 'Starter', items: ['Combination Cold Platter', 'Double-boiled Soup'] },
        {
          group: 'Mains',
          items: [
            'Roasted Herb Chicken',
            'Steamed Sea Bass, Superior Soy',
            'Wok-fried Prawns',
            'Braised Greens & Mushroom',
            'Seafood Fried Rice',
          ],
        },
        { group: 'Dessert', items: ['Chilled Mango Pudding', 'Petit Fours'] },
      ],
    },
  },
  {
    slug: 'vegetarian-set',
    name: 'Vegetarian Set',
    count: 3,
    priceFrom: 'From $15.80 / pax',
    pax: 'Min. 30 pax',
    tagline: 'Wholesome & meat-free',
    description:
      'Thoughtfully balanced vegetarian menus that never feel like an afterthought — vibrant, satisfying and full of flavour.',
    image: images.ingredients,
    sampleMenu: {
      title: 'Vegetarian Set — sample',
      sections: [
        { group: 'Rice & Noodles', items: ['Vegetable Briyani', 'Mee Goreng Sayur'] },
        {
          group: 'Mains',
          items: ['Sweet & Sour Mock Fish', 'Curry Vegetables', 'Sambal Tempeh & Tauhu', 'Stir-fried Greens'],
        },
        { group: 'Dessert', items: ['Bubur Cha Cha', 'Fresh Fruits'] },
      ],
    },
  },
  {
    slug: 'finger-food',
    name: 'Finger Food & Canapés',
    count: 4,
    priceFrom: 'From $2.20 / piece',
    pax: 'Min. 50 pieces',
    tagline: 'Elegant bite-sized',
    description:
      'Delicate canapés and hearty finger food for stand-up functions, launches and cocktail-style receptions.',
    image: images.plating,
    sampleMenu: {
      title: 'Canapé Selection — sample',
      sections: [
        {
          group: 'Cold',
          items: ['Smoked Chicken Crostini', 'Cucumber & Cream Cheese Cup', 'Fruit Skewers'],
        },
        {
          group: 'Hot',
          items: ['Mini Chicken Satay', 'Spring Rolls', 'Cocktail Otah', 'Mini Beef Slider'],
        },
      ],
    },
  },
  {
    slug: 'dessert-kuih',
    name: 'Dessert & Kuih',
    count: 2,
    priceFrom: 'From $1.80 / piece',
    pax: 'Min. 50 pieces',
    tagline: 'Sweet local favourites',
    description:
      'Traditional Nyonya kuih and modern desserts to round off any celebration on a sweet note.',
    image: images.dessert,
    sampleMenu: {
      title: 'Dessert & Kuih — sample',
      sections: [
        { group: 'Traditional', items: ['Kuih Lapis', 'Ondeh-Ondeh', 'Kuih Salat', 'Seri Muka'] },
        { group: 'Modern', items: ['Mango Cream Puff', 'Chocolate Brownie', 'Mini Tarts'] },
      ],
    },
  },
]

// ---- Process / how it works ----
export const process = [
  {
    step: '01',
    title: 'Tell us your occasion',
    text: 'Share your date, headcount, venue and budget. We listen first.',
  },
  {
    step: '02',
    title: 'We design your menu',
    text: 'Receive a tailored proposal with menu, styling and a transparent quote.',
  },
  {
    step: '03',
    title: 'Tasting & confirmation',
    text: 'Refine the details — arrange a tasting for larger events, then confirm.',
  },
  {
    step: '04',
    title: 'We deliver & serve',
    text: 'Our crew sets up, serves and clears, so you simply enjoy the day.',
  },
]

// ---- Trusted clients (real grayscale logos from intl.com.sg) ----
const C = '/assets/clients'
export const clients = [
  { name: 'Istana', logo: `${C}/Istana.png` },
  { name: 'Standard Chartered', logo: `${C}/Standard-Chartered.png` },
  { name: 'Ministry of Health', logo: `${C}/Ministry-of-Health.png` },
  { name: 'Ministry of Education', logo: `${C}/Ministry-of-Education.png` },
  { name: 'Ministry of Defence', logo: `${C}/Ministry-of-Defence.png` },
  { name: 'Singapore Police Force', logo: `${C}/Singapore-Police-Force.png` },
  { name: 'Singapore Armed Forces', logo: `${C}/Singapore-Arm-Forces.png` },
  { name: 'Singapore General Hospital', logo: `${C}/Singapore-General-Hospital.png` },
  { name: 'National University Hospital', logo: `${C}/NUH-National-University-Hospital.png` },
  { name: 'Singapore Chinese Cultural Centre', logo: `${C}/Singapore-Chinese-Cultural-Centre.png` },
  { name: "St. Joseph's Institution", logo: `${C}/St-Joseph-Institution.png` },
  { name: 'Montfort Care', logo: `${C}/Montfort-Care.png` },
  { name: "People's Association", logo: `${C}/People-Association.png` },
  { name: 'Ngee Ann Polytechnic', logo: `${C}/Ngee-Ann-Polytechnic.png` },
  { name: 'Institute of Technical Education', logo: `${C}/Institute-of-Technical-Education.png` },
  { name: 'Home Team Academy', logo: `${C}/Home-Team-Academy.png` },
  { name: 'Singapore Indian Development Association', logo: `${C}/Singapore-Indian-Development.png` },
  { name: 'National Day Parade Singapore', logo: `${C}/National-Day-Parade-Singapore-2024.png` },
]

// ---- Real certification badges from intl.com.sg ----
export const certBadges = [
  { name: 'MUIS Halal Certified', src: '/assets/certs/halal.png' },
  { name: 'ISO 22000 · SOCOTEC / SAC', src: '/assets/certs/iso-22000.png' },
]
export const awardsStrip = '/assets/certs/award.png'

// ---- Testimonials ----
export const testimonials = [
  {
    quote:
      'The food was outstanding and arrived piping hot. Our 300 guests could not stop praising the briyani. Setup was elegant and the crew were a joy to work with.',
    name: 'Nurul A.',
    role: 'Wedding, Tampines',
  },
  {
    quote:
      'We have engaged International Catering for our annual D&D three years running. Always punctual, always professional, and the menu keeps our staff happy.',
    name: 'David Lim',
    role: 'HR Lead, Corporate Client',
  },
  {
    quote:
      'Halal certification gave our committee peace of mind, and the value buffet stretched our budget beautifully without anyone feeling short-changed.',
    name: 'Mdm. Siti',
    role: 'Community Centre Event',
  },
]

// =============================================================
//  FAQs
// =============================================================
export const faqs = [
  {
    q: 'Is your food Halal certified?',
    a: 'Yes. International Catering is fully MUIS Halal certified — our kitchen, ingredients and entire supply chain are Halal, so every guest can dine with confidence.',
  },
  {
    q: 'How far in advance should I place my order?',
    a: 'We recommend confirming at least 5 to 7 working days before your event. For weddings, ballroom dinners and large functions, 3 to 4 weeks lets us plan the menu, styling and crew properly. Last-minute orders are sometimes possible — just call us.',
  },
  {
    q: 'What is the minimum order?',
    a: 'Most buffet menus start from 30 pax. Finger food and canapés are ordered by the piece (typically a minimum of 50 pieces), and ballroom dinners from 100 pax. We are happy to advise the best format for your headcount.',
  },
  {
    q: 'Do you deliver across Singapore?',
    a: 'Yes, we deliver island-wide. Delivery and setup fees depend on location, timing and order size, and are clearly itemised in your quotation. Some venues with restricted access may incur a surcharge.',
  },
  {
    q: 'Can you accommodate dietary requirements?',
    a: 'Absolutely. We cater for vegetarian, no-beef, low-spice and allergy-aware requirements. Let us know when you enquire and we will design or adjust the menu accordingly.',
  },
  {
    q: 'Do you provide service staff, setup and equipment?',
    a: 'Yes. Depending on the package we provide buffet line setup, chafing dishes, skirting, disposable or proper wares, and uniformed service crew for full-service events. Just tell us your venue and we will recommend the right setup.',
  },
  {
    q: 'Can I customise a menu or mix dishes from different packages?',
    a: 'Of course — custom menu design is one of our specialities. Share your theme, must-have dishes and budget and we will build a bespoke menu around your occasion.',
  },
  {
    q: 'How do I confirm a booking and make payment?',
    a: 'Once you are happy with the proposal, we confirm with a signed quotation and a deposit. The balance is settled before or on the event date. We accept bank transfer, PayNow and corporate invoicing.',
  },
  {
    q: 'What is your cancellation or postponement policy?',
    a: 'Cancellations made well ahead of the event are generally fully refundable on the deposit. Closer to the date, charges may apply as ingredients and crew are already committed. Postponements are accommodated subject to availability.',
  },
  {
    q: 'Do you cater for government and corporate accounts?',
    a: 'Yes. We are an experienced vendor to ministries, statutory boards, hospitals, schools and uniformed groups, and we are familiar with procurement, invoicing and on-site compliance requirements.',
  },
]

// =============================================================
//  JOURNAL / ARTICLES
// =============================================================
export const articles = [
  {
    slug: 'iso-22000-what-it-means',
    title: 'What ISO 22000 Certification Really Means for Your Event',
    category: 'Food Safety',
    date: '2026-05-18',
    readTime: '5 min read',
    excerpt:
      'Behind every safe buffet line is a food-safety system most guests never see. Here is what our ISO 22000 certification guarantees for your celebration.',
    image: images.ingredients,
    featured: true,
  },
  {
    slug: 'catering-for-government-events',
    title: 'A Caterer’s Guide to Government & Statutory Board Events',
    category: 'Corporate',
    date: '2026-04-30',
    readTime: '6 min read',
    excerpt:
      'From procurement quirks to on-site compliance, here is how we keep ministry and statutory board events running flawlessly.',
    image: images.corporate,
  },
  {
    slug: 'understanding-halal-certification',
    title: 'Understanding Halal Certification: More Than the Logo',
    category: 'Halal',
    date: '2026-04-12',
    readTime: '4 min read',
    excerpt:
      'MUIS Halal certification covers far more than the food itself. We unpack what it takes to earn — and keep — it.',
    image: images.service,
  },
  {
    slug: 'planning-for-dietary-requirements',
    title: 'Planning a Menu for Mixed Dietary Requirements',
    category: 'Planning',
    date: '2026-03-25',
    readTime: '5 min read',
    excerpt:
      'Vegetarian, no-beef, low-spice, allergy-aware — a practical framework for feeding a diverse guest list well.',
    image: images.plating,
  },
  {
    slug: 'how-much-food-per-guest',
    title: 'How Much Food Do You Really Need Per Guest?',
    category: 'Planning',
    date: '2026-03-08',
    readTime: '4 min read',
    excerpt:
      'Over-order and you waste; under-order and you worry. Our rule-of-thumb portions for buffets, receptions and sit-down dinners.',
    image: images.buffet,
  },
  {
    slug: 'wedding-buffet-vs-sit-down',
    title: 'Wedding Catering: Buffet or Sit-Down Dinner?',
    category: 'Weddings',
    date: '2026-02-20',
    readTime: '6 min read',
    excerpt:
      'The format you choose shapes the whole evening. A side-by-side look at cost, flow and atmosphere to help you decide.',
    image: images.wedding,
  },
]

export const articleCategories = ['All', 'Halal', 'Food Safety', 'Weddings', 'Corporate', 'Planning']

// =============================================================
//  ORDERING (mock of the live order page — Standard Buffet Menu B)
//  Mirrors intl.com.sg/buffet-menu/standard-buffet-package-menu-b
//  Pricing, inclusions & T&Cs are taken from the live page; the
//  dish options are representative. Engineers can wire this to the
//  real ordering backend.
// =============================================================
export const orderPackage = {
  slug: 'standard-buffet-package-menu-b',
  name: 'Standard Buffet Package — Menu B',
  type: 'International Buffet',
  pricePax: 17.0,
  pricePaxGst: 18.53,
  minPax: 30,
  coursesLabel: '8 dishes + 1 beverage',
  image: images.buffet,
  intro:
    'Build your own international buffet — choose one dish for each course below. Freshly prepared, delivered hot, with full table setup included.',
  // Pick one option per course.
  courses: [
    { key: 'rice', name: 'Rice & Noodle', options: ['Rice with Nuts & Raisin', 'Vegetable Fried Rice', 'Noodle with Shredded Chicken', 'Mee Goreng Mamak'] },
    { key: 'chicken', name: 'Chicken', options: ['Chicken Chop, Black Pepper Sauce', 'Chicken with Satay Sauce', 'Chicken with Potato', 'Curry Chicken'] },
    { key: 'fish', name: 'Fish', options: ['Fish Fillet with Lemon Sauce', 'Fish with Light Soya Sauce', 'Sweet & Sour Fish'] },
    { key: 'prawn', name: 'Prawn', options: ['Prawn with Garlic', 'Cereal Butter Prawn', 'Sambal Prawn'] },
    { key: 'vegetable', name: 'Vegetable', options: ['Stir-fried Mixed Vegetables', 'Sautéed Broccoli & Mushroom', 'Cabbage with Glass Noodle'] },
    { key: 'dimsum', name: 'Dim Sum', options: ['Chicken Siew Mai', 'Prawn Dumpling', 'Chicken Sausage Egg'] },
    { key: 'snack', name: 'Snack', options: ['Spring Roll', 'Curry Puff', 'Vegetable Samosa'] },
    { key: 'dessert', name: 'Dessert', options: ['Chocolate Éclair', 'Fruit Tartlet', 'Bubur Cha Cha', 'Seasonal Fresh Fruits'] },
    { key: 'beverage', name: 'Beverage', options: ['Soft Drinks', 'Cordial / Fruit Punch', 'Hot Coffee & Tea'] },
  ],
  inclusions: [
    'Complete buffet table layout with skirting & silk floral arrangement',
    'Food warmer & drink dispenser',
    'Full set of disposable wares, serviette & trash bag',
    'Punctual delivery, setup & collection by our crew',
  ],
  delivery: {
    base: '$90.00 (w/GST $98.10)',
    surcharges: [
      { area: 'CBD / Orchard', fee: '+ $10.90 (w/GST)' },
      { area: 'Sentosa', fee: '+ $21.80 (w/GST)' },
      { area: 'No-lift access', fee: '+ $65.40 per level' },
    ],
    consumption: 'Food to be consumed within 3 hours of setup',
    lead: 'Order at least 3 working days in advance',
    payment: 'PayNow to UEN 200001078K, 5 working days before the event',
    paynowQr: '/assets/order/paynow-qr.jpeg',
    cancellation: [
      '5 working days before — 50% charge',
      '3 working days before — 80% charge',
      '1 working day before — 100% charge',
    ],
  },
}
