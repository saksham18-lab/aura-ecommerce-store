export const PRODUCTS = [
  {
    id: 'aura-headphones-v1',
    name: 'AURA Pulse Pro Wireless Headphones',
    category: 'Audio',
    price: 299.99,
    originalPrice: 349.99,
    rating: 4.9,
    reviewsCount: 142,
    badge: 'BESTSELLER',
    inStock: true,
    stockCount: 12,
    image: '/images/product_headphones.png',
    description: 'Master-grade active noise-canceling headphones featuring custom 45mm neodymium drivers, 40-hour battery life, spatial audio processing, and ultra-comfortable memory foam ear cushions.',
    specs: [
      { label: 'Driver Size', value: '45mm Neodymium' },
      { label: 'Battery Life', value: '40 Hours (ANC On)' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 + 3.5mm' },
      { label: 'Weight', value: '250g' }
    ]
  },
  {
    id: 'aura-watch-ultra',
    name: 'AURA Apex Titanium Smartwatch',
    category: 'Wearables',
    price: 399.00,
    originalPrice: 449.00,
    rating: 4.8,
    reviewsCount: 98,
    badge: 'NEW RELEASE',
    inStock: true,
    stockCount: 8,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    description: 'Aerospace-grade titanium chassis with Sapphire glass crystal. Continuous ECG, SPO2 monitoring, dual-frequency GPS, and 100m water resistance built for extreme endurance.',
    specs: [
      { label: 'Display', value: '1.4" Ultra-Bright AMOLED' },
      { label: 'Case Material', value: 'Grade 5 Titanium' },
      { label: 'Water Rating', value: '10 ATM (100m)' },
      { label: 'Battery', value: 'Up to 14 Days' }
    ]
  },
  {
    id: 'aura-keys-g7',
    name: 'AURA Forge Custom Mechanical Keyboard',
    category: 'Workspace',
    price: 189.50,
    originalPrice: 219.99,
    rating: 4.9,
    reviewsCount: 210,
    badge: 'HOT',
    inStock: true,
    stockCount: 15,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    description: 'CNC machined anodized aluminum body, hot-swappable tactile switches, gasket mount design, per-key RGB backlighting, and solid walnut wrist rest.',
    specs: [
      { label: 'Switch Type', value: 'Linear Custom Lubricated' },
      { label: 'Keycaps', value: 'Double-shot PBT Cherry' },
      { label: 'Mount Style', value: 'Gasket Mount' },
      { label: 'Connection', value: 'Tri-Mode (2.4G/BT/USB-C)' }
    ]
  },
  {
    id: 'aura-speaker-halo',
    name: 'AURA Resonance Hi-Fi Portable Speaker',
    category: 'Audio',
    price: 149.00,
    originalPrice: 179.00,
    rating: 4.7,
    reviewsCount: 85,
    badge: 'SALE',
    inStock: true,
    stockCount: 6,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    description: '360-degree room-filling acoustic architecture with dual passive radiators, IP67 dust/waterproof enclosure, and ambient ring LED lighting.',
    specs: [
      { label: 'Power Output', value: '45W Peak' },
      { label: 'Battery Life', value: '24 Hours' },
      { label: 'Waterproof', value: 'IP67 Rated' },
      { label: 'Lighting', value: 'Dynamic Ambient Aura' }
    ]
  },
  {
    id: 'aura-earbuds-air',
    name: 'AURA Cloud ANC Wireless Earbuds',
    category: 'Audio',
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.8,
    reviewsCount: 167,
    badge: null,
    inStock: true,
    stockCount: 20,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    description: 'Featherlight 4.2g ergonomic design, adaptive noise transparency mode, wireless Qi charging case with clear transparent lid housing.',
    specs: [
      { label: 'Noise Reduction', value: '-42dB Hybrid ANC' },
      { label: 'Playtime', value: '32 Hours Total' },
      { label: 'Latency', value: '38ms Ultra-Low' },
      { label: 'Charging', value: 'Qi Wireless + Fast USB-C' }
    ]
  },
  {
    id: 'aura-desk-mat',
    name: 'AURA Zen Ergonomic Felt Desk Mat',
    category: 'Workspace',
    price: 49.00,
    originalPrice: 59.00,
    rating: 4.6,
    reviewsCount: 74,
    badge: null,
    inStock: true,
    stockCount: 25,
    image: 'https://images.unsplash.com/photo-1616440342232-017fb70588fc?auto=format&fit=crop&w=800&q=80',
    description: 'Premium merino wool felt with anti-slip natural cork backing. Protects desk surfaces, softens keyboard acoustics, and elevates aesthetic clutter-free setup.',
    specs: [
      { label: 'Material', value: '100% Merino Wool & Cork' },
      { label: 'Dimensions', value: '900mm x 400mm x 4mm' },
      { label: 'Maintenance', value: 'Stain & Water Resistant' },
      { label: 'Color', value: 'Space Charcoal' }
    ]
  },
  {
    id: 'aura-lamp-lume',
    name: 'AURA Lumina Smart Monitor Light Bar',
    category: 'Smart Home',
    price: 89.99,
    originalPrice: 109.99,
    rating: 4.9,
    reviewsCount: 119,
    badge: 'TOP RATED',
    inStock: true,
    stockCount: 18,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    description: 'Asymmetric optical glare-free desk lamp with wireless desktop touch controller, auto-dimming ambient light sensor, and high Ra95 color rendering.',
    specs: [
      { label: 'Color Temp', value: '2700K - 6500K Adjustable' },
      { label: 'CRI', value: 'Ra >= 95' },
      { label: 'Control', value: 'Wireless Dial Controller' },
      { label: 'Power', value: 'USB-C Powered' }
    ]
  },
  {
    id: 'aura-dock-mag',
    name: 'AURA MagDrive 3-in-1 Charging Stand',
    category: 'Smart Home',
    price: 79.50,
    originalPrice: 95.00,
    rating: 4.7,
    reviewsCount: 92,
    badge: null,
    inStock: true,
    stockCount: 14,
    image: 'https://images.unsplash.com/photo-1622445268465-843d1b91316b?auto=format&fit=crop&w=800&q=80',
    description: 'Fast 15W magnetic wireless charging stand for Phone, Smartwatch, and Earbuds simultaneously. Weighted aluminum alloy base with soft touch finish.',
    specs: [
      { label: 'Fast Charge', value: '15W Max Magnetic' },
      { label: 'Outputs', value: '3 Devices Simultaneously' },
      { label: 'Safety', value: 'Over-heat & Foreign Object Protection' },
      { label: 'Build', value: 'Machined Anodized Alloy' }
    ]
  }
];

export const CATEGORIES = ['All', 'Audio', 'Wearables', 'Workspace', 'Smart Home'];

export const PROMO_CODES = {
  'AURA20': { discountPercentage: 20, description: '20% off total order' },
  'WELCOME10': { discountPercentage: 10, description: '10% off for new members' },
  'FREESHIP': { freeShipping: true, description: 'Free shipping on any order' }
};
