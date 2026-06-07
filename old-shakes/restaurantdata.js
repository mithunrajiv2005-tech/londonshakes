// ═══════════════════════════════════════════════════════════════
//  THE LONDON — MICHELIN-STAR RESTAURANT DATA
//  Centralized data for all restaurant content
// ═══════════════════════════════════════════════════════════════

export const restaurantInfo = {
  name: 'The London',
  tagline: 'Where Every Bite Tells a Story',
  description: 'An intimate celebration of modern Indian cuisine elevated to its finest expression. Nestled in the heart of New Delhi, The London offers a culinary journey where ancient spice traditions meet contemporary European technique.',
  founded: '2019',
  location: {
    address: '12 Royal Exchange, Connaught Place',
    city: 'New Delhi',
    state: 'Delhi',
    pin: '110001',
    fullAddress: '12 Royal Exchange, Connaught Place, New Delhi — 110001'
  },
  contact: {
    phone: '+91 98765 43210',
    email: 'reservations@thelondonrestaurant.in',
    instagram: '@thelondonrestaurant',
  },
  hours: [
    { days: 'Monday — Thursday', lunch: '12:00 — 15:00', dinner: '19:00 — 22:30' },
    { days: 'Friday', lunch: '12:00 — 15:00', dinner: '19:00 — 23:00' },
    { days: 'Saturday', lunch: '12:30 — 15:30', dinner: '19:00 — 23:00' },
    { days: 'Sunday', lunch: '12:00 — 15:30', dinner: '19:00 — 22:00' },
  ],
  awards: [
    { year: '2024', award: 'Michelin Star', org: 'Michelin Guide' },
    { year: '2024', award: 'Best Fine Dining', org: 'Times Food Awards' },
    { year: '2023', award: 'Top 50 Restaurants in India', org: 'Condé Nast Traveller' },
    { year: '2023', award: 'Chef of the Year — Finalist', org: 'James Beard Foundation' },
    { year: '2022', award: 'Best New Restaurant', org: 'Food & Wine India' },
  ],
  instagram: [
    { id: 1, caption: 'Seared scallop, coconut beurre blanc, curry leaf oil', gradient: 'linear-gradient(135deg, #1a0f05, #2d1a0d, #3d2515)' },
    { id: 2, caption: 'The Chef\'s Table experience, bathed in candlelight', gradient: 'linear-gradient(135deg, #0d0d0d, #1a1a1a, #0d0d0d)' },
    { id: 3, caption: 'Lamb raan, pomegranate reduction, mint chutney foam', gradient: 'linear-gradient(135deg, #1a0509, #2d0f15, #1a050a)' },
    { id: 4, caption: 'Our cellar — over 800 labels from 40 countries', gradient: 'linear-gradient(135deg, #0a0514, #150920, #0a0514)' },
    { id: 5, caption: 'Cardamom panna cotta, saffron gel, pistachio crumble', gradient: 'linear-gradient(135deg, #1a150a, #2d2215, #1a150a)' },
    { id: 6, caption: 'The private dining room — intimate gatherings for 10', gradient: 'linear-gradient(135deg, #080d14, #10162a, #080d14)' },
  ]
};

// ─── CHEF DATA ──────────────────────────────────────────────────
export const chef = {
  name: 'Chef Arjun Kapoor',
  title: 'Executive Chef & Co-Founder',
  bio: `Born in Mumbai to a family of restaurateurs, Arjun Kapoor's culinary journey began at the age of eight, watching his grandmother transform humble spices into extraordinary flavours. After graduating with distinction from the Institute of Hotel Management, Mumbai, he honed his craft in the kitchens of Alain Ducasse in Paris, Thomas Keller's The French Laundry, and two years as sous chef at Nobu, London.

  Returning to India in 2018, Arjun channelled a decade of European fine dining mastery into a singular vision: to celebrate India's extraordinary culinary heritage through a modern, globally-fluent lens. The London was born from this vision in 2019.`,
  philosophy: `"Food is memory, culture, and identity — served on a plate. At The London, we don't just cook; we translate generations of wisdom into each dish. Every spice tells a story, every technique honours a tradition, and every plate is a conversation between India's past and its magnificent future."`,
  education: ['IHM Mumbai — Gold Medal, 2010', 'École Ferrandi, Paris — Advanced Patisserie, 2012', 'Stage at El Celler de Can Roca, 2015'],
  media: ['The New York Times', 'Bon Appétit', 'NDTV Food', 'BBC Good Food', 'Vogue India', 'The Hindu'],
  signature: ['Kampot Pepper Crab', 'Lamb Raan "The London Way"', 'Cardamom Panna Cotta'],
};

// ─── MENU DATA ───────────────────────────────────────────────────
export const menuCategories = [
  { id: 'dinner',    label: 'Dinner',    icon: '✦',  desc: 'An evening of exceptional flavour' },
  { id: 'lunch',     label: 'Lunch',     icon: '◈',  desc: 'Refined midday dining' },
  { id: 'brunch',    label: 'Brunch',    icon: '◇',  desc: 'Weekend indulgence' },
  { id: 'desserts',  label: 'Desserts',  icon: '◉',  desc: 'Sweet finales, artfully composed' },
  { id: 'cocktails', label: 'Cocktails', icon: '▣',  desc: 'Craft libations & signatures' },
  { id: 'wine',      label: 'Wine',      icon: '◆',  desc: '800+ labels from 40 countries' },
  { id: 'beverages', label: 'Beverages', icon: '○',  desc: 'Non-alcoholic & specialty drinks' },
];

export const menuItems = [

  // ─── DINNER ───────────────────────────────────────────────────
  {
    id: 'd1', category: 'dinner', course: 'Small Plates',
    name: 'Kampot Pepper Crab',
    description: 'Whole blue swimmer crab, Kampot pepper sauce, charred scallion, garlic chips, brioche toast.',
    price: 2800, badge: 'Chef\'s Signature',
    dietary: ['gf'], allergens: ['Shellfish', 'Gluten'],
    gradient: 'food-photo-dinner',
  },
  {
    id: 'd2', category: 'dinner', course: 'Small Plates',
    name: 'Burrata & Black Truffle',
    description: 'Puglia burrata, shaved black truffle, winter greens, pickled walnut, sourdough tuile.',
    price: 1800, badge: null,
    dietary: ['v', 'gf'], allergens: ['Dairy', 'Nuts'],
    gradient: 'food-photo-dinner',
  },
  {
    id: 'd3', category: 'dinner', course: 'Mains',
    name: 'Lamb Raan "The London Way"',
    description: '48-hour slow-roasted lamb leg, pomegranate reduction, smoked aubergine, mint chutney foam, saffron jus.',
    price: 3600, badge: 'Most Loved',
    dietary: ['gf'], allergens: ['Dairy'],
    gradient: 'food-photo-dinner',
  },
  {
    id: 'd4', category: 'dinner', course: 'Mains',
    name: 'Coastal Halibut',
    description: 'Pan-seared halibut, coconut beurre blanc, curry leaf oil, crisp capers, micro coriander, turmeric emulsion.',
    price: 3200, badge: null,
    dietary: ['gf'], allergens: ['Fish', 'Dairy'],
    gradient: 'food-photo-dinner',
  },
  {
    id: 'd5', category: 'dinner', course: 'Mains',
    name: 'Wagyu Tenderloin (200g)',
    description: 'A5 Japanese Wagyu, charcoal roasted, bone marrow butter, pickled daikon, wasabi cream, jus gras.',
    price: 6800, badge: 'Premium',
    dietary: ['gf'], allergens: ['Dairy'],
    gradient: 'food-photo-dinner',
  },
  {
    id: 'd6', category: 'dinner', course: 'Vegetarian',
    name: 'Jackfruit Nihari',
    description: 'Slow-braised jackfruit in aromatic nihari masala, bone-marrow emulsion (vegan option), charcoal naan.',
    price: 1900, badge: null,
    dietary: ['vg', 'v'], allergens: ['Gluten'],
    gradient: 'food-photo-dinner',
  },

  // ─── LUNCH ────────────────────────────────────────────────────
  {
    id: 'l1', category: 'lunch', course: 'Starters',
    name: 'Crispy Duck Chaat',
    description: 'Confit duck leg, masala chickpea, tamarind reduction, pomegranate, mint yoghurt.',
    price: 1400,
    dietary: ['gf'], allergens: ['Dairy'],
    gradient: 'food-photo-lunch',
  },
  {
    id: 'l2', category: 'lunch', course: 'Mains',
    name: 'Short Rib Bao',
    description: '12-hour braised short rib, hoisin glaze, cucumber pickle, peanut crumble, black sesame.',
    price: 1800, badge: 'Crowd Favourite',
    dietary: [], allergens: ['Gluten', 'Nuts', 'Soya'],
    gradient: 'food-photo-lunch',
  },
  {
    id: 'l3', category: 'lunch', course: 'Mains',
    name: 'Mushroom Risotto',
    description: 'Wild porcini, chanterelle, and oyster mushroom risotto, aged Parmesan, white truffle oil, chives.',
    price: 1600,
    dietary: ['v', 'gf'], allergens: ['Dairy'],
    gradient: 'food-photo-lunch',
  },
  {
    id: 'l4', category: 'lunch', course: 'Mains',
    name: 'Pan-Seared Salmon',
    description: 'Atlantic salmon, dill beurre blanc, crispy capers, potato fondant, seasonal greens.',
    price: 2000,
    dietary: ['gf'], allergens: ['Fish', 'Dairy'],
    gradient: 'food-photo-lunch',
  },

  // ─── BRUNCH ───────────────────────────────────────────────────
  {
    id: 'b1', category: 'brunch', course: 'Classics',
    name: 'Eggs Benedict Royale',
    description: 'Cold-smoked salmon, poached hen eggs, hollandaise, brioche, micro greens. Served with house fries.',
    price: 1400,
    dietary: [], allergens: ['Fish', 'Dairy', 'Gluten', 'Eggs'],
    gradient: 'food-photo-brunch',
  },
  {
    id: 'b2', category: 'brunch', course: 'Classics',
    name: 'Shakshuka Al Madhbah',
    description: 'Slow-cooked spiced tomato sauce, hen eggs, feta, harissa oil, sourdough, za\'atar.',
    price: 1200,
    dietary: ['v', 'gf'], allergens: ['Dairy', 'Eggs', 'Gluten'],
    gradient: 'food-photo-brunch',
  },
  {
    id: 'b3', category: 'brunch', course: 'The London Specialties',
    name: 'Masala French Toast',
    description: 'Brioche french toast, green cardamom custard, rose compote, saffron crème fraîche, candied pistachios.',
    price: 1300, badge: 'Weekend Special',
    dietary: ['v'], allergens: ['Dairy', 'Gluten', 'Eggs', 'Nuts'],
    gradient: 'food-photo-brunch',
  },
  {
    id: 'b4', category: 'brunch', course: 'The London Specialties',
    name: 'Avocado & Burrata Board',
    description: 'Whipped burrata, smashed avocado, dukkah, pickled jalapeño, heirloom tomatoes, sourdough toast.',
    price: 1500,
    dietary: ['v', 'gf'], allergens: ['Dairy', 'Nuts', 'Gluten'],
    gradient: 'food-photo-brunch',
  },

  // ─── DESSERTS ─────────────────────────────────────────────────
  {
    id: 'ds1', category: 'desserts', course: 'Plated Desserts',
    name: 'Cardamom Panna Cotta',
    description: 'Silken cardamom panna cotta, saffron gel, compressed mango, pistachio crumble, rose water foam.',
    price: 900, badge: 'Signature',
    dietary: ['v', 'gf'], allergens: ['Dairy', 'Nuts'],
    gradient: 'food-photo-dessert',
  },
  {
    id: 'ds2', category: 'desserts', course: 'Plated Desserts',
    name: 'Valrhona Chocolate Sphere',
    description: '72% dark chocolate sphere, raspberry coulis, 24k gold leaf, maldon salt, crème anglaise.',
    price: 1100,
    dietary: ['v', 'gf'], allergens: ['Dairy', 'Soya'],
    gradient: 'food-photo-dessert',
  },
  {
    id: 'ds3', category: 'desserts', course: 'Cheese',
    name: 'Artisan Cheese Board (Selection of 5)',
    description: 'Curated selection of five artisan cheeses, seasonal fruit paste, honey comb, crackers, candied walnuts.',
    price: 1600,
    dietary: ['v'], allergens: ['Dairy', 'Gluten', 'Nuts'],
    gradient: 'food-photo-dessert',
  },

  // ─── COCKTAILS ────────────────────────────────────────────────
  {
    id: 'c1', category: 'cocktails', course: 'Signatures',
    name: 'The London Negroni',
    description: 'London Dry Gin, Campari, sweet vermouth, orange bitters, dehydrated orange, smoked with cherry wood.',
    price: 1200, badge: 'Bestseller',
    dietary: ['vg'], allergens: [],
    gradient: 'food-photo-cocktail',
  },
  {
    id: 'c2', category: 'cocktails', course: 'Signatures',
    name: 'Saffron Mule',
    description: 'Saffron-infused vodka, house ginger beer, lime, rose water, crystallised saffron strands.',
    price: 1100,
    dietary: ['vg'], allergens: [],
    gradient: 'food-photo-cocktail',
  },
  {
    id: 'c3', category: 'cocktails', course: 'Signatures',
    name: 'Royal Old Fashioned',
    description: 'Cardamom-washed Bourbon, jaggery syrup, aromatic bitters, orange peel, gold leaf, king ice cube.',
    price: 1400,
    dietary: ['vg'], allergens: [],
    gradient: 'food-photo-cocktail',
  },
  {
    id: 'c4', category: 'cocktails', course: 'Zero Proof',
    name: 'Garden of Eden (NA)',
    description: 'Seedlip Spice 94, cucumber, elderflower, mint, lime, tonic. Sophisticated & alcohol-free.',
    price: 750,
    dietary: ['vg', 'gf'], allergens: [],
    gradient: 'food-photo-cocktail',
  },

  // ─── WINE ─────────────────────────────────────────────────────
  {
    id: 'w1', category: 'wine', course: 'Champagne & Sparkling',
    name: 'Moët & Chandon Brut Imperial NV',
    description: 'Crisp and lively with notes of white peach, pear and brioche. Champagne, France.',
    price: 9500, badge: null,
    dietary: ['vg'], allergens: ['Sulphites'],
    gradient: 'food-photo-wine',
  },
  {
    id: 'w2', category: 'wine', course: 'Whites',
    name: 'Château Pouilly-Fumé 2021',
    description: 'Elegant Sauvignon Blanc with citrus zest, flint, and white flower. Loire Valley, France.',
    price: 7800,
    dietary: ['v'], allergens: ['Sulphites'],
    gradient: 'food-photo-wine',
  },
  {
    id: 'w3', category: 'wine', course: 'Reds',
    name: 'Barolo Riserva 2019, Marchesi',
    description: 'Powerful and complex Nebbiolo. Dried roses, tar, tobacco, cherries. Piedmont, Italy.',
    price: 12500, badge: 'Sommelier\'s Pick',
    dietary: ['v'], allergens: ['Sulphites'],
    gradient: 'food-photo-wine',
  },
  {
    id: 'w4', category: 'wine', course: 'Rosé',
    name: 'Château Minuty Rosé 2022',
    description: 'Delicate, pale rosé with strawberry, peach, and a mineral finish. Provence, France.',
    price: 7200,
    dietary: ['v'], allergens: ['Sulphites'],
    gradient: 'food-photo-wine',
  },

  // ─── BEVERAGES ────────────────────────────────────────────────
  {
    id: 'bv1', category: 'beverages', course: 'Hot Beverages',
    name: 'Kahwah Chai',
    description: 'Kashmiri green tea, saffron, cardamom, cinnamon, rose petals, almonds. Served in hand-painted clay cups.',
    price: 420,
    dietary: ['vg', 'gf'], allergens: ['Nuts'],
    gradient: 'food-photo-beverage',
  },
  {
    id: 'bv2', category: 'beverages', course: 'Cold Beverages',
    name: 'Rose Lychee Cooler',
    description: 'Fresh lychee juice, rose water, elderflower cordial, lime, basil seeds, sparkling water.',
    price: 580,
    dietary: ['vg', 'gf'], allergens: [],
    gradient: 'food-photo-beverage',
  },
  {
    id: 'bv3', category: 'beverages', course: 'Hot Beverages',
    name: 'Single Origin Pour Over',
    description: 'Ethiopian Yirgacheffe, 87-point rated beans, bloom pour-over method. Served black or with oat milk.',
    price: 520, badge: null,
    dietary: ['vg', 'gf'], allergens: [],
    gradient: 'food-photo-beverage',
  },
];

// ─── TESTIMONIALS ────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Food Critic, Condé Nast Traveller India',
    review: 'The London has achieved something extraordinary — a dining experience that feels simultaneously rooted in India\'s rich culinary tapestry and effortlessly global in its ambition. The Wagyu is transformative.',
    rating: 5,
    initials: 'PS',
    occasion: 'Anniversary Dinner',
  },
  {
    id: 2,
    name: 'James Whitfield',
    role: 'International Restaurant Critic',
    review: 'Chef Kapoor\'s Kampot Pepper Crab is among the finest dishes I\'ve eaten anywhere in the world. The technique is impeccable, the flavours profound. An extraordinary restaurant.',
    rating: 5,
    initials: 'JW',
    occasion: 'Business Dinner',
  },
  {
    id: 3,
    name: 'Aisha Al-Hassan',
    role: 'Executive, LVMH India',
    review: 'We hosted our annual board dinner at The London and it surpassed every expectation. The private dining room is magnificent, the service exquisite. Our guests from Paris were deeply impressed.',
    rating: 5,
    initials: 'AA',
    occasion: 'Corporate Event',
  },
  {
    id: 4,
    name: 'Rohan & Meera Mehta',
    role: 'Regulars',
    review: 'Our anniversary destination every year without question. The team remembers our preferences, the chef sends special petit fours for the occasion. It is, quite simply, our happiest place.',
    rating: 5,
    initials: 'RM',
    occasion: 'Anniversary',
  },
];

// ─── EVENTS ──────────────────────────────────────────────────────
export const upcomingEvents = [
  {
    id: 'ev1',
    title: 'Grand Cru Wine Tasting',
    subtitle: 'An Evening with Château Pétrus',
    description: 'Join our Sommelier, Guillaume Faure, for an intimate vertical tasting of six vintages of Château Pétrus. Paired with a five-course menu by Chef Kapoor.',
    date: 'Friday, 20 June 2026',
    time: '7:00 PM — 10:30 PM',
    price: '₹8,500 per person',
    capacity: '18 guests only',
    gradient: 'linear-gradient(135deg, #0a0514, #150920, #0a0514)',
    type: 'wine',
  },
  {
    id: 'ev2',
    title: 'Chef\'s Table: Omakase',
    subtitle: 'A 12-Course Culinary Journey',
    description: 'An exclusive 12-course omakase experience at our coveted Chef\'s Table, where Arjun Kapoor cooks for just six guests. A once-a-month celebration of seasonal produce.',
    date: 'Saturday, 28 June 2026',
    time: '7:30 PM — 11:00 PM',
    price: '₹12,000 per person',
    capacity: '6 guests only',
    gradient: 'linear-gradient(135deg, #1a0509, #2d0f15, #1a050a)',
    type: 'chefs_table',
  },
  {
    id: 'ev3',
    title: 'Live Jazz & Dinner',
    subtitle: 'Music & Fine Dining',
    description: 'The acclaimed Ravi Shankar Trio perform live as you dine. An à la carte evening enriched by soulful jazz, available every Friday this month.',
    date: 'Every Friday, June 2026',
    time: '8:00 PM — Midnight',
    price: 'À la carte',
    capacity: 'Limited seats',
    gradient: 'linear-gradient(135deg, #080d14, #10162a, #080d14)',
    type: 'entertainment',
  },
];

// ─── PRIVATE EVENT TYPES ──────────────────────────────────────────
export const privateEventTypes = [
  {
    id: 'corporate',
    title: 'Corporate Dining',
    subtitle: 'Executive Excellence',
    description: 'From board dinners to team celebrations, our private rooms and bespoke menus create the perfect environment for business moments that matter.',
    capacity: '10 — 80 guests',
    rooms: ['The Library (10 guests)', 'The Conservatory (30 guests)', 'Full Venue Hire (80 guests)'],
    includes: ['Dedicated event manager', 'Custom menu consultation', 'AV & presentation setup', 'Premium bar packages', 'Personalized place cards'],
    icon: '◈',
  },
  {
    id: 'wedding',
    title: 'Wedding Celebrations',
    subtitle: 'A Day to Remember',
    description: 'Your wedding deserves the finest backdrop. The London offers intimate reception dinners and rehearsal dinners that create memories to last a lifetime.',
    capacity: '20 — 80 guests',
    rooms: ['Full Venue (80 guests)', 'The Conservatory (30 guests)'],
    includes: ['Wedding specialist', 'Floral arrangement coordination', 'Tasting sessions', 'Champagne reception', 'Bespoke wedding cake'],
    icon: '◇',
  },
  {
    id: 'birthday',
    title: 'Birthday Celebrations',
    subtitle: 'The Perfect Evening',
    description: 'Celebrate with those who matter most. Our team crafts personalised birthday experiences with bespoke menus, surprise courses, and unforgettable touches.',
    capacity: '6 — 40 guests',
    rooms: ['The Private Room (16 guests)', 'The Conservatory (40 guests)'],
    includes: ['Personalised menu card', 'Birthday cake & sparklers', 'Special birthday amuse-bouche', 'Photography service (on request)', 'Champagne toast'],
    icon: '✦',
  },
  {
    id: 'custom',
    title: 'Custom Events',
    subtitle: 'Your Vision, Our Craft',
    description: 'Product launches, artistic collaborations, intimate soirées — if you can dream it, we can create it. Our event team thrives on the extraordinary.',
    capacity: 'Flexible',
    rooms: ['Any room or full venue'],
    includes: ['Full creative collaboration', 'Custom branding options', 'Unique menu creation', 'Flexible setup', 'Dedicated event team'],
    icon: '◉',
  },
];

// ─── GIFT CARD AMOUNTS ────────────────────────────────────────────
export const giftCardAmounts = [1000, 2500, 5000, 10000, 25000, 50000];
