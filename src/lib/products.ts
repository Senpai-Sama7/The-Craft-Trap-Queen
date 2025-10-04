export type Product = {
  id: string;
  name: string;
  slug: string;
  category: 'Apparel' | 'Drinkware' | 'Accessories' | 'Sporting Gear' | 'Office';
  price: number;
  description: string;
  imageId: string;
  customizationOptions: {
    text: boolean;
    colors: boolean;
  };
};

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Cybernetic Glow T-Shirt',
    slug: 'cybernetic-glow-t-shirt',
    category: 'Apparel',
    price: 29.99,
    description: 'A premium cotton t-shirt with a customizable neon-reactive chest emblem. Perfect for navigating the neon-drenched streets of Neo-Kyoto.',
    imageId: 't-shirt-1',
    customizationOptions: { text: true, colors: true },
  },
  {
    id: 'prod_002',
    name: 'Neural-Link Hoodie',
    slug: 'neural-link-hoodie',
    category: 'Apparel',
    price: 79.99,
    description: 'Stay warm in the data-winds with this augmented reality integrated hoodie. Features customizable glowing circuit patterns.',
    imageId: 'hoodie-1',
    customizationOptions: { text: false, colors: true },
  },
  {
    id: 'prod_003',
    name: 'Chrono-Synth Tank Top',
    slug: 'chrono-synth-tank-top',
    category: 'Apparel',
    price: 24.99,
    description: 'Lightweight and breathable, this tank top is perfect for the synthwave summer. Customize it with your personal hacker tag.',
    imageId: 'tank-top-1',
    customizationOptions: { text: true, colors: false },
  },
  {
    id: 'prod_004',
    name: 'Glitch-Ware Mug',
    slug: 'glitch-ware-mug',
    category: 'Drinkware',
    price: 15.99,
    description: 'A ceramic mug that appears to glitch. Your daily dose of caffeine, now with more cyberpunk aesthetic. Customizable text.',
    imageId: 'mug-1',
    customizationOptions: { text: true, colors: false },
  },
  {
    id: 'prod_005',
    name: 'Hydro-Core Water Bottle',
    slug: 'hydro-core-water-bottle',
    category: 'Drinkware',
    price: 22.99,
    description: 'Stay hydrated on your urban explorations. This stainless steel bottle features a temperature display and customizable glow logo.',
    imageId: 'water-bottle-1',
    customizationOptions: { text: true, colors: true },
  },
  {
    id: 'prod_006',
    name: 'Data-Stream Tumbler',
    slug: 'data-stream-tumbler',
    category: 'Drinkware',
    price: 19.99,
    description: 'Insulated tumbler with an animated data-stream effect. Personalize with your corporate or faction logo.',
    imageId: 'tumbler-1',
    customizationOptions: { text: true, colors: true },
  },
  {
    id: 'prod_007',
    name: 'Holo-Shell Phone Case',
    slug: 'holo-shell-phone-case',
    category: 'Accessories',
    price: 34.99,
    description: 'Protect your device with this holographic, impact-resistant phone case. Customize the projected image.',
    imageId: 'phone-case-1',
    customizationOptions: { text: false, colors: true },
  },
  {
    id: 'prod_008',
    name: 'Code-Matrix Sticker Pack',
    slug: 'code-matrix-sticker-pack',
    category: 'Accessories',
    price: 9.99,
    description: 'A set of 10 high-quality vinyl stickers featuring iconic cyberpunk symbols and code snippets. Not customizable.',
    imageId: 'sticker-1',
    customizationOptions: { text: false, colors: false },
  },
  {
    id: 'prod_009',
    name: 'Zen-Matrix Yoga Mat',
    slug: 'zen-matrix-yoga-mat',
    category: 'Sporting Gear',
    price: 49.99,
    description: 'Find your center in the chaos. This yoga mat features a calming, glowing pattern. Customizable color.',
    imageId: 'yoga-mat-1',
    customizationOptions: { text: false, colors: true },
  },
  {
    id: 'prod_010',
    name: 'Grid-Runner Gym Bag',
    slug: 'grid-runner-gym-bag',
    category: 'Sporting Gear',
    price: 59.99,
    description: 'Durable and spacious, this gym bag has electroluminescent panels for high visibility on night runs.',
    imageId: 'gym-bag-1',
    customizationOptions: { text: true, colors: true },
  },
  {
    id: 'prod_011',
    name: 'Interface Mouse Pad',
    slug: 'interface-mouse-pad',
    category: 'Office',
    price: 25.99,
    description: 'A large gaming mouse pad with a high-precision surface and a design resembling a starship control interface.',
    imageId: 'mouse-pad-1',
    customizationOptions: { text: true, colors: false },
  },
];

export const categories = [
  'Apparel',
  'Drinkware',
  'Accessories',
  'Sporting Gear',
  'Office',
] as const;
