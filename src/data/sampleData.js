// Realistic Sample Data for Sweet Crust Bakery

export const INITIAL_STORES = [
  {
    id: 'store-1',
    name: 'Sweet Crust — Baner',
    locality: 'Baner',
    address: 'Shop 4 & 5, High Street, Near Balewadi Phata, Baner, Pune',
    distance: '0.8 KM',
    openingHours: '08:00 AM - 11:00 PM',
    isOpen: true,
    dailyCakeCapacity: 50,
    scheduledOrdersCount: 42,
    deliveryAvailable: true,
    deliveryFee: 40,
    phone: '+91 98765 43210'
  },
  {
    id: 'store-2',
    name: 'Sweet Crust — Aundh',
    locality: 'Aundh',
    address: 'DP Road, Next to Westend Mall, Aundh, Pune',
    distance: '2.4 KM',
    openingHours: '08:00 AM - 10:30 PM',
    isOpen: true,
    dailyCakeCapacity: 40,
    scheduledOrdersCount: 38,
    deliveryAvailable: true,
    deliveryFee: 50,
    phone: '+91 98765 43211'
  },
  {
    id: 'store-3',
    name: 'Sweet Crust — Kothrud',
    locality: 'Kothrud',
    address: 'Ideal Colony, Paud Road, Kothrud, Pune',
    distance: '3.8 KM',
    openingHours: '08:30 AM - 10:00 PM',
    isOpen: true,
    dailyCakeCapacity: 35,
    scheduledOrdersCount: 35, // Fully booked demo scenario for custom cakes on specific dates!
    deliveryAvailable: true,
    deliveryFee: 60,
    phone: '+91 98765 43212'
  },
  {
    id: 'store-4',
    name: 'Sweet Crust — Viman Nagar',
    locality: 'Viman Nagar',
    address: 'Datta Mandir Chowk, Viman Nagar, Pune',
    distance: '5.2 KM',
    openingHours: '08:00 AM - 11:00 PM',
    isOpen: true,
    dailyCakeCapacity: 60,
    scheduledOrdersCount: 24,
    deliveryAvailable: true,
    deliveryFee: 70,
    phone: '+91 98765 43213'
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🧁' },
  { id: 'cakes', name: 'Cakes', icon: '🎂' },
  { id: 'pastries', name: 'Pastries', icon: '🍰' },
  { id: 'cupcakes', name: 'Cupcakes', icon: '🧁' },
  { id: 'brownies', name: 'Brownies', icon: '🍫' },
  { id: 'cookies', name: 'Cookies', icon: '🍪' },
  { id: 'breads', name: 'Breads', icon: '🍞' },
  { id: 'donuts', name: 'Donuts', icon: '🍩' },
  { id: 'croissants', name: 'Croissants', icon: '🥐' },
  { id: 'muffins', name: 'Muffins', icon: '🧁' },
  { id: 'cheesecakes', name: 'Cheesecakes', icon: '🍰' },
  { id: 'desserts', name: 'Desserts', icon: '🍮' },
  { id: 'savories', name: 'Savories', icon: '🥨' },
  { id: 'beverages', name: 'Beverages', icon: '☕' },
  { id: 'combos', name: 'Combos', icon: '🎁' }
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Chocolate Truffle Cake',
    category: 'cakes',
    price: 699,
    rating: 4.9,
    reviewsCount: 142,
    description: 'Rich dark Belgian chocolate sponge layered with smooth chocolate ganache and finished with chocolate curls.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER', 'EGGLESS', 'FRESH', 'PREMIUM'],
    isEggless: true,
    isVeg: true,
    availableWeights: [
      { label: '500g', price: 699 },
      { label: '1 KG', price: 1199 },
      { label: '1.5 KG', price: 1699 },
      { label: '2 KG', price: 2199 }
    ],
    ingredients: ['Belgian Dark Chocolate', 'Wheat Flour', 'Cocoa Powder', 'Butter', 'Fresh Cream', 'Vanilla Extract'],
    allergens: ['Contains Wheat (Gluten)', 'Dairy', 'Soy'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-2',
    name: 'Red Velvet Cream Cheese Cake',
    category: 'cakes',
    price: 799,
    rating: 4.8,
    reviewsCount: 98,
    description: 'Classic velvety crimson sponge layers complemented with silky, tangy cream cheese frosting.',
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER', 'PREMIUM'],
    isEggless: false,
    isVeg: false,
    availableWeights: [
      { label: '500g', price: 799 },
      { label: '1 KG', price: 1399 },
      { label: '1.5 KG', price: 1899 },
      { label: '2 KG', price: 2399 }
    ],
    ingredients: ['Cocoa', 'Cream Cheese', 'Butter', 'Eggs', 'Buttermilk', 'Flour'],
    allergens: ['Contains Eggs', 'Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-3',
    name: 'Fresh Pineapple Cream Cake',
    category: 'cakes',
    price: 599,
    rating: 4.7,
    reviewsCount: 86,
    description: 'Moist vanilla sponge filled with juicy tropical pineapple chunks and topped with light whipped cream.',
    image: 'https://images.unsplash.com/photo-1643910509764-1add565de3e4?auto=format&fit=crop&w=800&q=80',
    badges: ['EGGLESS', 'FRESH'],
    isEggless: true,
    isVeg: true,
    availableWeights: [
      { label: '500g', price: 599 },
      { label: '1 KG', price: 999 },
      { label: '1.5 KG', price: 1399 },
      { label: '2 KG', price: 1799 }
    ],
    ingredients: ['Fresh Pineapple', 'Vanilla Sponge', 'Whipped Cream', 'Maraschino Cherries'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-4',
    name: 'Red Velvet Pastry',
    category: 'pastries',
    price: 120,
    rating: 4.9,
    reviewsCount: 210,
    description: 'Single serving of luxurious red velvet layered with rich cream cheese frosting.',
    image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER'],
    isEggless: true,
    isVeg: true,
    options: [
      { name: 'Extra Cream', price: 20 },
      { name: 'Extra Chocolate Drizzle', price: 20 }
    ],
    ingredients: ['Wheat Flour', 'Cream Cheese', 'Cocoa', 'Vanilla'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-5',
    name: 'Chocolate Lava Pastry',
    category: 'pastries',
    price: 140,
    rating: 4.8,
    reviewsCount: 175,
    description: 'Warm chocolate cake with a molten oozing center of pure Belgian dark chocolate.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    badges: ['FRESH', 'BESTSELLER'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Belgian Chocolate', 'Butter', 'Sugar', 'Flour'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-6',
    name: 'Artisanal Garlic Bread Loaf',
    category: 'breads',
    price: 150,
    rating: 4.8,
    reviewsCount: 64,
    description: 'Freshly baked sourdough loaf infused with roasted garlic, herb butter, and parsley.',
    image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=800&q=80',
    badges: ['FRESH', 'VEG'],
    isEggless: true,
    isVeg: true,
    availableSizes: [
      { label: 'Regular', price: 150 },
      { label: 'Large', price: 220 }
    ],
    options: [
      { name: 'Mozzarella Cheese', price: 40 },
      { name: 'Pickled Jalapenos', price: 20 }
    ],
    ingredients: ['Wheat Flour', 'Garlic', 'Butter', 'Parsley', 'Yeast'],
    allergens: ['Gluten', 'Dairy'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-7',
    name: 'Chunky Chocolate Chip Cookies',
    category: 'cookies',
    price: 180,
    rating: 4.9,
    reviewsCount: 189,
    description: 'Golden buttery cookies loaded with dark chocolate chunks and sea salt flakes.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER', 'EGGLESS'],
    isEggless: true,
    isVeg: true,
    packSizes: [
      { label: '4 pcs', price: 180 },
      { label: '8 pcs', price: 320 },
      { label: '12 pcs', price: 450 }
    ],
    ingredients: ['Butter', 'Brown Sugar', 'Dark Chocolate Chips', 'Flour', 'Vanilla'],
    allergens: ['Gluten', 'Dairy'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-8',
    name: 'French Butter Croissant',
    category: 'croissants',
    price: 130,
    rating: 4.9,
    reviewsCount: 112,
    description: 'Flaky, buttery multi-layered French croissant baked fresh every morning.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    badges: ['FRESH', 'NEW'],
    isEggless: false,
    isVeg: false,
    ingredients: ['French Butter', 'Flour', 'Yeast', 'Eggs', 'Milk'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-9',
    name: 'New York Baked Cheesecake Slice',
    category: 'cheesecakes',
    price: 240,
    rating: 4.9,
    reviewsCount: 156,
    description: 'Dense, smooth, and creamy New York style cheesecake on a graham cracker crust.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    badges: ['PREMIUM', 'BESTSELLER'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Cream Cheese', 'Graham Cracker Crust', 'Vanilla', 'Sour Cream'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-10',
    name: 'Assorted Cupcake Box (Set of 4)',
    category: 'cupcakes',
    price: 320,
    rating: 4.8,
    reviewsCount: 94,
    description: 'Includes 1 Chocolate Truffle, 1 Red Velvet, 1 Vanilla Bean, and 1 Blueberry Cupcake.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER', 'EGGLESS'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Flour', 'Butter', 'Cocoa', 'Vanilla', 'Cream Cheese', 'Fruit Puree'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-11',
    name: 'Fudge Walnut Brownie',
    category: 'brownies',
    price: 150,
    rating: 4.8,
    reviewsCount: 130,
    description: 'Fudgy chocolate brownie packed with toasted English walnuts and dark cocoa.',
    image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=800&q=80',
    badges: ['EGGLESS'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Dark Chocolate', 'Butter', 'Walnuts', 'Flour', 'Sugar'],
    allergens: ['Tree Nuts', 'Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-12',
    name: 'Glazed Belgian Chocolate Donut',
    category: 'donuts',
    price: 99,
    rating: 4.7,
    reviewsCount: 88,
    description: 'Soft yeast donut dipped in glossy Belgian dark chocolate glaze and sprinkles.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    badges: ['FRESH'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Flour', 'Yeast', 'Belgian Chocolate', 'Milk'],
    allergens: ['Gluten', 'Dairy'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-13',
    name: 'Paneer Tikka Puff Pastry',
    category: 'savories',
    price: 85,
    rating: 4.7,
    reviewsCount: 79,
    description: 'Crispy golden puff pastry stuffed with spiced cottage cheese tikka filling.',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    badges: ['FRESH', 'VEG'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Paneer', 'Puff Pastry', 'Spices', 'Butter'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-14',
    name: 'Iced Hazelnut Cold Coffee',
    category: 'beverages',
    price: 160,
    rating: 4.9,
    reviewsCount: 104,
    description: 'Double shot espresso blended with chilled milk, hazelnut syrup, and vanilla ice cream.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Espresso Coffee', 'Milk', 'Hazelnut Syrup', 'Ice Cream'],
    allergens: ['Dairy', 'Nuts'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-15',
    name: 'Blueberry Streusel Muffin',
    category: 'muffins',
    price: 110,
    rating: 4.8,
    reviewsCount: 65,
    description: 'Golden bakery muffin bursting with fresh wild blueberries and crunchy cinnamon streusel topping.',
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80',
    badges: ['FRESH', 'EGGLESS'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Blueberries', 'Flour', 'Brown Sugar', 'Butter', 'Cinnamon'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-16',
    name: 'Double Chocolate Chip Muffin',
    category: 'muffins',
    price: 120,
    rating: 4.9,
    reviewsCount: 78,
    description: 'Decadent cocoa muffin loaded with dark chocolate chips and a melted chocolate center.',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER', 'EGGLESS'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Dark Cocoa', 'Choco Chips', 'Butter', 'Flour'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-17',
    name: 'Classic Italian Tiramisu Cup',
    category: 'desserts',
    price: 180,
    rating: 4.9,
    reviewsCount: 115,
    description: 'Espresso-soaked savoiardi ladyfingers layered with velvety mascarpone cheese cream and dusted with Dutch cocoa.',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    badges: ['PREMIUM', 'BESTSELLER'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Mascarpone Cheese', 'Espresso Coffee', 'Cocoa Powder', 'Savoiardi Biscuit'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-18',
    name: 'Belgian Chocolate Mousse Cup',
    category: 'desserts',
    price: 160,
    rating: 4.8,
    reviewsCount: 89,
    description: 'Light, airy, and intensely rich 70% dark Belgian chocolate mousse topped with chocolate shavings.',
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=800&q=80',
    badges: ['EGGLESS'],
    isEggless: true,
    isVeg: true,
    ingredients: ['Belgian Dark Chocolate', 'Fresh Whipped Cream', 'Vanilla'],
    allergens: ['Dairy'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-19',
    name: 'Black Forest Celebration Cake',
    category: 'cakes',
    price: 649,
    rating: 4.8,
    reviewsCount: 128,
    description: 'Layers of moist chocolate sponge brushed with cherry syrup, whipped vanilla cream, and dark chocolate flakes.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER', 'EGGLESS'],
    isEggless: true,
    isVeg: true,
    availableWeights: [
      { label: '500g', price: 649 },
      { label: '1 KG', price: 1099 },
      { label: '1.5 KG', price: 1549 },
      { label: '2 KG', price: 1999 }
    ],
    ingredients: ['Flour', 'Cocoa', 'Cherries', 'Whipped Cream', 'Dark Chocolate'],
    allergens: ['Dairy', 'Gluten'],
    status: 'ACTIVE'
  },
  {
    id: 'prod-20',
    name: 'French Country Sourdough Loaf',
    category: 'breads',
    price: 160,
    rating: 4.9,
    reviewsCount: 92,
    description: 'Naturally fermented artisanal sourdough with a blistered crust and open, chewy interior.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    badges: ['FRESH', 'VEG'],
    isEggless: true,
    isVeg: true,
    availableSizes: [
      { label: 'Regular (400g)', price: 160 },
      { label: 'Large (750g)', price: 260 }
    ],
    ingredients: ['Organic Wheat Flour', 'Wild Sourdough Starter', 'Sea Salt', 'Water'],
    allergens: ['Gluten'],
    status: 'ACTIVE'
  }
];

export const INITIAL_COMBOS = [
  {
    id: 'combo-1',
    name: 'Grand Birthday Combo',
    category: 'combos',
    price: 999,
    originalPrice: 1149,
    discountAmount: 150,
    rating: 4.9,
    reviewsCount: 76,
    description: '500g Chocolate Truffle Cake + 4 Assorted Cupcakes + Birthday Greeting Card + Candles set.',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
    badges: ['BESTSELLER', 'SAVE ₹150'],
    isEggless: true,
    isVeg: true,
    items: ['500g Chocolate Truffle Cake', '4 Cupcakes', 'Birthday Card', 'Celebration Candles']
  },
  {
    id: 'combo-2',
    name: 'Celebration Combo',
    category: 'combos',
    price: 1299,
    originalPrice: 1549,
    discountAmount: 250,
    rating: 4.8,
    reviewsCount: 52,
    description: '1 KG Fresh Fruit Cake + 4 Choco Chip Cookies + 2 Cold Coffees + Party Popper.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80',
    badges: ['SAVE ₹250'],
    isEggless: true,
    isVeg: true,
    items: ['1 KG Fruit Cake', '4 Choco Chip Cookies', '2 Cold Coffees', 'Party Popper']
  }
];

export const CUSTOM_CAKE_OPTIONS = {
  sizes: [
    { id: '500g', label: '500g', price: 699, weightMultiplier: 1.0 },
    { id: '1kg', label: '1 KG', price: 1199, weightMultiplier: 1.7 },
    { id: '1.5kg', label: '1.5 KG', price: 1699, weightMultiplier: 2.4 },
    { id: '2kg', label: '2 KG', price: 2199, weightMultiplier: 3.1 }
  ],
  flavors: [
    { id: 'choco', label: 'Belgian Chocolate', extraPrice: 0, desc: 'Rich 55% cocoa dark ganache' },
    { id: 'vanilla', label: 'Madagascar Vanilla Bean', extraPrice: 0, desc: 'Classic pure vanilla bean sponge' },
    { id: 'redvelvet', label: 'Red Velvet', extraPrice: 100, desc: 'Crimson cocoa sponge with cream cheese' },
    { id: 'butterscotch', label: 'Crunchy Butterscotch', extraPrice: 50, desc: 'Golden caramel crunch praline' },
    { id: 'blackforest', label: 'Classic Black Forest', extraPrice: 50, desc: 'Dark cherries with kirsch whipped cream' },
    { id: 'pineapple', label: 'Fresh Pineapple', extraPrice: 0, desc: 'Real tropical pineapple compote' },
    { id: 'mango', label: 'Alphonso Mango', extraPrice: 100, desc: 'Seasonal Alphonso mango pulp' },
    { id: 'strawberry', label: 'Fresh Strawberry', extraPrice: 80, desc: 'Sweet strawberry compote' },
    { id: 'coffee', label: 'Mocha Espresso Coffee', extraPrice: 80, desc: 'Rich espresso infused chocolate' },
    { id: 'caramel', label: 'Salted Caramel Pecan', extraPrice: 120, desc: 'Housemade butter caramel drizzle' }
  ],
  eggTypes: [
    { id: 'eggless', label: 'Eggless (100% Veg)', available: true },
    { id: 'egg', label: 'With Egg', available: true },
    { id: 'vegan', label: 'Vegan (Dairy Free)', available: true }
  ],
  shapes: [
    { id: 'round', label: 'Classic Round', extraPrice: 0 },
    { id: 'square', label: 'Modern Square', extraPrice: 50 },
    { id: 'heart', label: 'Romantic Heart', extraPrice: 100 },
    { id: 'rectangle', label: 'Sheet Rectangle', extraPrice: 150 },
    { id: 'custom', label: '3D Custom Sculpted', extraPrice: 300 }
  ],
  frostings: [
    { id: 'chocolate', label: 'Belgian Chocolate Ganache', extraPrice: 0 },
    { id: 'vanilla', label: 'Whipped Vanilla Buttercream', extraPrice: 0 },
    { id: 'creamcheese', label: 'Tangy Cream Cheese', extraPrice: 100 },
    { id: 'whippedcream', label: 'Light Dairy Whipped Cream', extraPrice: 0 },
    { id: 'swissbuttercream', label: 'Swiss Meringue Buttercream', extraPrice: 80 }
  ],
  decorations: [
    { id: 'garnish', label: 'Chocolate Garnish & Curls', price: 100 },
    { id: 'fruits', label: 'Fresh Exotic Fruits Basket', price: 150 },
    { id: 'flowers', label: 'Edible Fresh Flowers', price: 200 },
    { id: 'photoprint', label: 'Edible Photo Print', price: 150 },
    { id: 'premium', label: 'Premium Gold Leaf & Macarons', price: 300 }
  ],
  addCardPrice: 30,
  photoPrintPrice: 150
};

export const INITIAL_ORDERS = [
  {
    id: 'BAK10245',
    customerName: 'Rahul Sharma',
    customerPhone: '+91 98765 11111',
    customerEmail: 'rahul.s@example.com',
    storeId: 'store-1',
    storeName: 'Sweet Crust — Baner',
    orderType: 'DELIVERY',
    deliveryAddress: {
      type: 'Home',
      flatNo: '402, Sunshine Apartments',
      street: 'Veerbhadra Nagar Road',
      area: 'Baner',
      city: 'Pune',
      pincode: '411045'
    },
    deliveryDate: '2026-09-11',
    deliveryTimeSlot: '05:00 PM - 06:00 PM',
    occasion: 'Birthday',
    specialRequest: 'Please keep the cake refrigerated until delivery. Write "Happy Birthday Rahul!" neatly.',
    items: [
      {
        id: 'item-1',
        productName: 'Custom Chocolate Truffle Cake',
        isCustomCake: true,
        customization: {
          size: '1 KG',
          flavor: 'Belgian Chocolate',
          eggType: 'Eggless',
          shape: 'Heart',
          frosting: 'Belgian Chocolate Ganache',
          decoration: 'Premium Gold Leaf & Macarons',
          message: 'Happy Birthday Rahul!',
          hasPhoto: true,
          photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          photoApprovalStatus: 'APPROVED'
        },
        quantity: 1,
        unitPrice: 1649
      },
      {
        id: 'item-2',
        productName: 'Red Velvet Pastry',
        quantity: 2,
        unitPrice: 120
      }
    ],
    subtotal: 1889,
    discountAmount: 100,
    appliedCoupon: 'CAKE100',
    deliveryFee: 50,
    taxAmount: 73,
    totalAmount: 1912,
    paymentMethod: 'UPI',
    paymentStatus: 'PAID',
    transactionId: 'TXN10245899',
    status: 'BAKING', // Active stage demo
    stages: [
      { name: 'Order Confirmed', completed: true, time: '02:30 PM' },
      { name: 'Ingredients Prepared', completed: true, time: '03:00 PM' },
      { name: 'Baking', completed: true, current: true, time: '03:45 PM' },
      { name: 'Decoration', completed: false },
      { name: 'Quality Check', completed: false },
      { name: 'Packed', completed: false },
      { name: 'Ready for Delivery', completed: false },
      { name: 'Out for Delivery', completed: false },
      { name: 'Delivered', completed: false }
    ],
    qualityCheck: {
      sizeMatch: true,
      decorationMatch: true,
      messageMatch: true,
      packagingCheck: true,
      photoCheck: true,
      status: 'PENDING',
      rejectedReason: ''
    },
    createdAt: '2026-09-11T14:30:00.000Z'
  },
  {
    id: 'BAK10246',
    customerName: 'Amit Verma',
    customerPhone: '+91 98220 22222',
    customerEmail: 'amit.v@example.com',
    storeId: 'store-1',
    storeName: 'Sweet Crust — Baner',
    orderType: 'PICKUP',
    deliveryDate: '2026-09-11',
    deliveryTimeSlot: '06:00 PM - 07:00 PM',
    occasion: 'Anniversary',
    specialRequest: 'Pack with candles and knife.',
    items: [
      {
        id: 'item-3',
        productName: 'Red Velvet Cream Cheese Cake',
        quantity: 1,
        unitPrice: 1399,
        selectedWeight: '1 KG'
      }
    ],
    subtotal: 1399,
    discountAmount: 0,
    deliveryFee: 0,
    taxAmount: 70,
    totalAmount: 1469,
    paymentMethod: 'Credit Card',
    paymentStatus: 'PAID',
    transactionId: 'TXN998241',
    status: 'DECORATING',
    stages: [
      { name: 'Order Confirmed', completed: true, time: '01:00 PM' },
      { name: 'Ingredients Prepared', completed: true, time: '01:30 PM' },
      { name: 'Baking', completed: true, time: '02:30 PM' },
      { name: 'Decoration', completed: true, current: true, time: '03:15 PM' },
      { name: 'Quality Check', completed: false },
      { name: 'Packed', completed: false },
      { name: 'Ready for Pickup', completed: false }
    ],
    createdAt: '2026-09-11T13:00:00.000Z'
  }
];

export const INITIAL_INVENTORY = [
  { id: 'inv-1', name: 'Refined Wheat Flour (Maida)', category: 'Flour', stock: 250, unit: 'KG', minStock: 50, costPerUnit: 45 },
  { id: 'inv-2', name: 'Granulated White Sugar', category: 'Sugar', stock: 100, unit: 'KG', minStock: 30, costPerUnit: 42 },
  { id: 'inv-3', name: 'Unsalted Dairy Butter', category: 'Dairy', stock: 45, unit: 'KG', minStock: 15, costPerUnit: 480 },
  { id: 'inv-4', name: 'Fresh Whipping Cream', category: 'Dairy', stock: 4, unit: 'L', minStock: 10, costPerUnit: 220, isLow: true }, // Low stock trigger
  { id: 'inv-5', name: 'Belgian Dark Chocolate (55%)', category: 'Chocolate', stock: 25, unit: 'KG', minStock: 8, costPerUnit: 650 },
  { id: 'inv-6', name: 'Farm Fresh Eggs', category: 'Poultry', stock: 800, unit: 'PCS', minStock: 200, costPerUnit: 7 },
  { id: 'inv-7', name: 'Fresh Strawberries', category: 'Produce', stock: 2, unit: 'KG', minStock: 5, costPerUnit: 350, isLow: true },
  { id: 'inv-8', name: 'Cocoa Powder (Dutch Process)', category: 'Chocolate', stock: 18, unit: 'KG', minStock: 5, costPerUnit: 400 }
];

export const INITIAL_RECIPES = [
  {
    productId: 'prod-1',
    productName: 'Chocolate Truffle Cake — 1 KG',
    ingredients: [
      { name: 'Refined Wheat Flour', quantity: '300g' },
      { name: 'Sugar', quantity: '250g' },
      { name: 'Cocoa Powder', quantity: '80g' },
      { name: 'Butter', quantity: '120g' },
      { name: 'Fresh Cream', quantity: '200ml' },
      { name: 'Belgian Dark Chocolate', quantity: '150g' }
    ]
  },
  {
    productId: 'prod-2',
    productName: 'Red Velvet Cream Cheese Cake — 1 KG',
    ingredients: [
      { name: 'Refined Wheat Flour', quantity: '350g' },
      { name: 'Sugar', quantity: '280g' },
      { name: 'Cocoa Powder', quantity: '30g' },
      { name: 'Cream Cheese', quantity: '250g' },
      { name: 'Butter', quantity: '150g' },
      { name: 'Eggs', quantity: '4 PCS' }
    ]
  }
];

export const INITIAL_SUPPLIERS = [
  { id: 'sup-1', name: 'ABC Flour Mills', contactPerson: 'Suresh Kumar', category: 'Flour & Grains', phone: '+91 98111 22233', email: 'orders@abcflour.com' },
  { id: 'sup-2', name: 'Dairy Fresh Organics', contactPerson: 'Anita Deshmukh', category: 'Milk / Butter / Cream', phone: '+91 98222 33344', email: 'supply@dairyfresh.com' },
  { id: 'sup-3', name: 'Chocolate World Ltd', contactPerson: 'Vikram Joshi', category: 'Belgian Chocolate & Cocoa', phone: '+91 98333 44455', email: 'sales@chocoworld.com' },
  { id: 'sup-4', name: 'Fresh Produce Co', contactPerson: 'Ramesh Patil', category: 'Exotic Fruits', phone: '+91 98444 55566', email: 'fruitco@freshproduce.com' }
];

export const INITIAL_COUPONS = [
  {
    code: 'CAKE100',
    discountType: 'FLAT',
    discountValue: 100,
    minOrderValue: 500,
    maxDiscount: 100,
    description: 'Flat ₹100 OFF on orders above ₹500',
    expiryDate: '2026-12-31',
    status: 'ACTIVE'
  },
  {
    code: 'BIRTHDAY15',
    discountType: 'PERCENTAGE',
    discountValue: 15,
    minOrderValue: 800,
    maxDiscount: 300,
    description: '15% OFF up to ₹300 on Birthday Orders',
    expiryDate: '2026-12-31',
    status: 'ACTIVE'
  },
  {
    code: 'WELCOME20',
    discountType: 'PERCENTAGE',
    discountValue: 20,
    minOrderValue: 400,
    maxDiscount: 150,
    description: '20% OFF up to ₹150 for New Customers',
    expiryDate: '2026-12-31',
    status: 'ACTIVE'
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    customerName: 'Priya K.',
    productName: 'Chocolate Truffle Cake',
    ratings: { taste: 5, freshness: 5, design: 5, packaging: 5, delivery: 5 },
    overallRating: 5.0,
    comment: 'The cake was absolutely heavenly! Super moist, rich dark chocolate ganache, and delivered right on time for my dad’s birthday!',
    date: '2026-09-08'
  },
  {
    id: 'rev-2',
    customerName: 'Rohan Mehta',
    productName: 'Red Velvet Pastry',
    ratings: { taste: 5, freshness: 4, design: 5, packaging: 4, delivery: 5 },
    overallRating: 4.6,
    comment: 'Best red velvet in Pune. Cream cheese frosting has the perfect tanginess.',
    date: '2026-09-05'
  }
];

export const INITIAL_SUPPORT_TICKETS = [
  {
    id: 'TCK-8801',
    orderId: 'BAK10245',
    customerName: 'Rahul Sharma',
    category: 'Customization Issue',
    subject: 'Cake message spelling check',
    description: 'Wanted to confirm if the message "Happy Birthday Rahul!" is spelled properly in chocolate cursive.',
    status: 'OPEN',
    priority: 'HIGH',
    createdAt: '2026-09-11T14:45:00.000Z'
  }
];
