export const menuCategories = [
  { id: 'signature', label: 'Signature Shakes', icon: '✦' },
  { id: 'chocolate', label: 'Chocolate Shakes', icon: '◈' },
  { id: 'fruit', label: 'Fruit Shakes', icon: '◇' },
  { id: 'icecream', label: 'Ice Cream Specials', icon: '◉' },
  { id: 'premium', label: 'Premium London Specials', icon: '♛' },
];

export const menuItems = [
  // SIGNATURE
  {
    id: 's1', category: 'signature',
    name: 'The Westminster',
    description: 'Velvety vanilla bean, honeycomb crumble, and salted caramel drizzle on a toasted brioche rim.',
    price: 399, image: '🥛',
    emoji: '🏛️', badge: 'Best Seller'
  },
  {
    id: 's2', category: 'signature',
    name: 'Piccadilly Dream',
    description: 'Brown butter toffee, espresso swirl, and Madagascar vanilla with gold dust finish.',
    price: 449, image: '☕',
    emoji: '✨', badge: 'Chef\'s Pick'
  },
  {
    id: 's3', category: 'signature',
    name: 'Knightsbridge Royale',
    description: 'Tahitian vanilla, edible gold leaf, truffle honey, and aged cheddar foam — our most opulent creation.',
    price: 599, image: '👑',
    emoji: '🌟', badge: 'Premium'
  },
  {
    id: 's4', category: 'signature',
    name: 'Chelsea Morning',
    description: 'Rose water, lychee, cardamom-infused milk, topped with dried rose petals and pistachio.',
    price: 379, image: '🌹',
    emoji: '🌸', badge: null
  },

  // CHOCOLATE
  {
    id: 'c1', category: 'chocolate',
    name: 'Dark Knight',
    description: '85% Valrhona dark chocolate, black sesame, activated charcoal, and smoked salt crystal.',
    price: 429, image: '🍫',
    emoji: '🖤', badge: 'Intense'
  },
  {
    id: 'c2', category: 'chocolate',
    name: 'Belgian Gold',
    description: 'Single-origin Belgian milk chocolate, hazelnut praline, and vanilla bean whipped cream.',
    price: 399, image: '🍫',
    emoji: '🏅', badge: 'Best Seller'
  },
  {
    id: 'c3', category: 'chocolate',
    name: 'White Fog',
    description: 'Ivory white chocolate, matcha swirl, lavender honey, and crystallized violet garnish.',
    price: 419, image: '🍵',
    emoji: '❄️', badge: null
  },
  {
    id: 'c4', category: 'chocolate',
    name: 'Mocha Parliament',
    description: 'Colombian espresso, 70% dark chocolate, candied orange peel, and cold foam.',
    price: 449, image: '☕',
    emoji: '⚡', badge: 'New'
  },

  // FRUIT
  {
    id: 'f1', category: 'fruit',
    name: 'Strawberry Fields',
    description: 'Garden-fresh Kentish strawberries, basil sorbet, and hand-churned clotted cream.',
    price: 349, image: '🍓',
    emoji: '🌿', badge: 'Seasonal'
  },
  {
    id: 'f2', category: 'fruit',
    name: 'Mango Raj',
    description: 'Alphonso mango purée, saffron milk, cardamom, and toasted coconut flakes.',
    price: 369, image: '🥭',
    emoji: '☀️', badge: 'Popular'
  },
  {
    id: 'f3', category: 'fruit',
    name: 'Berry Parliament',
    description: 'Wild blueberry, blackcurrant, elderflower cordial, and lemon zest cream.',
    price: 359, image: '🫐',
    emoji: '💜', badge: null
  },
  {
    id: 'f4', category: 'fruit',
    name: 'Peach Blossom',
    description: 'White peach, jasmine tea infusion, honey, and ginger cream with candied peach.',
    price: 379, image: '🍑',
    emoji: '🌸', badge: 'New'
  },

  // ICE CREAM
  {
    id: 'i1', category: 'icecream',
    name: 'Royal Sundae Shake',
    description: 'Three scoops of artisan gelato blended with whole milk, topped with a full ice cream crown.',
    price: 499, image: '🍨',
    emoji: '👑', badge: 'Indulgent'
  },
  {
    id: 'i2', category: 'icecream',
    name: 'Affogato Storm',
    description: 'Vanilla gelato, double espresso pour, amaretti crumble, and coffee caramel swirl.',
    price: 469, image: '☕',
    emoji: '⛈️', badge: 'Popular'
  },
  {
    id: 'i3', category: 'icecream',
    name: 'Cookie Monster',
    description: 'Cookies & cream gelato, Oreo crumble, vanilla soft-serve swirl, and chocolate sauce.',
    price: 449, image: '🍪',
    emoji: '🍪', badge: 'Kids\' Fav'
  },
  {
    id: 'i4', category: 'icecream',
    name: 'Caramel Tower',
    description: 'Salted caramel gelato, butterscotch ripple, praline crunch, and toffee popcorn.',
    price: 479, image: '🍮',
    emoji: '🏗️', badge: null
  },

  // PREMIUM
  {
    id: 'p1', category: 'premium',
    name: 'The Crown Jewel',
    description: 'Kobe-grade vanilla from Tahiti, 24k edible gold flakes, Dom Pérignon foam, and diamond sugar crystals. Our pièce de résistance.',
    price: 999, image: '💎',
    emoji: '💎', badge: '★ Signature'
  },
  {
    id: 'p2', category: 'premium',
    name: 'Tower of London',
    description: 'Seven-layer shake: dark chocolate, caramel, vanilla, strawberry, hazelnut, pistachio, and champagne cream.',
    price: 799, image: '🏰',
    emoji: '🏰', badge: 'Showpiece'
  },
  {
    id: 'p3', category: 'premium',
    name: 'Buckingham Blend',
    description: 'Earl Grey infused milk, bergamot crème, Madagascan vanilla, honeycomb ice cream, and gold leaf.',
    price: 699, image: '🫖',
    emoji: '🫖', badge: 'Exclusive'
  },
  {
    id: 'p4', category: 'premium',
    name: 'Thames Midnight',
    description: 'Midnight black sesame, activated charcoal gelato, silver dust, dark rum caramel, and silver leaf.',
    price: 749, image: '🌊',
    emoji: '🌑', badge: 'Limited'
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Food Blogger',
    review: 'The Crown Jewel shake is unlike anything I\'ve ever tasted. Pure liquid gold. London Shakes has redefined what a milkshake can be.',
    rating: 5,
    avatar: 'P'
  },
  {
    id: 2,
    name: 'James Whitfield',
    role: 'Restaurant Critic',
    review: 'An extraordinary experience from first sip to last. The attention to detail — from the gold-rimmed glasses to the artisanal ingredients — is exceptional.',
    rating: 5,
    avatar: 'J'
  },
  {
    id: 3,
    name: 'Aisha Patel',
    role: 'Lifestyle Influencer',
    review: 'Westminster is my go-to every weekend. The ambiance is pure luxury and the shakes taste like they\'re made with pure magic.',
    rating: 5,
    avatar: 'A'
  },
  {
    id: 4,
    name: 'Rohan Mehta',
    role: 'Regular Customer',
    review: 'Best milkshakes in the city, no contest. The Mango Raj brings back the most beautiful memories. Absolutely divine.',
    rating: 5,
    avatar: 'R'
  }
];