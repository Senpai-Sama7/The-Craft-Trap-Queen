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
    name: 'Royalty Graphic Tee',
    slug: 'royalty-graphic-tee',
    category: 'Apparel',
    price: 34.99,
    description: 'A premium cotton t-shirt with a bold, custom graphic. Perfect for making a statement on the streets.',
    imageId: 't-shirt-1',
    customizationOptions: { text: true, colors: true },
  },
  {
    id: 'prod_002',
    name: 'Uptown Hoodie',
    slug: 'uptown-hoodie',
    category: 'Apparel',
    price: 89.99,
    description: 'Stay cozy and stylish in this luxury fleece-lined hoodie. Features subtle embroidered details and a modern fit.',
    imageId: 'hoodie-1',
    customizationOptions: { text: false, colors: true },
  },
  {
    id: 'prod_003',
    name: 'Summer Vibes Tank',
    slug: 'summer-vibes-tank',
    category: 'Apparel',
    price: 29.99,
    description: 'Lightweight and breathable, this tank top is perfect for warm days. Customize it with your own mantra.',
    imageId: 'tank-top-1',
    customizationOptions: { text: true, colors: false },
  },
  {
    id: 'prod_004',
    name: 'Morning Brew Mug',
    slug: 'morning-brew-mug',
    category: 'Drinkware',
    price: 18.99,
    description: 'A sleek ceramic mug with a matte finish. Your daily dose of caffeine, now in a more stylish package.',
    imageId: 'mug-1',
    customizationOptions: { text: true, colors: false },
  },
  {
    id: 'prod_005',
    name: 'Go-Getter Water Bottle',
    slug: 'go-getter-water-bottle',
    category: 'Drinkware',
    price: 25.99,
    description: 'Stay hydrated on the move. This stainless steel bottle features a minimalist design and keeps your drinks cool.',
    imageId: 'water-bottle-1',
    customizationOptions: { text: true, colors: true },
  },
  {
    id: 'prod_006',
    name: 'City Sleek Tumbler',
    slug: 'city-sleek-tumbler',
    category: 'Drinkware',
    price: 22.99,
    description: 'Insulated tumbler with a sophisticated matte finish. Personalize with your initials or a favorite icon.',
    imageId: 'tumbler-1',
    customizationOptions: { text: true, colors: true },
  },
  {
    id: 'prod_007',
    name: 'Aura Phone Case',
    slug: 'aura-phone-case',
    category: 'Accessories',
    price: 39.99,
    description: 'Protect your device with this chic, impact-resistant phone case. Available in a range of colors.',
    imageId: 'phone-case-1',
    customizationOptions: { text: false, colors: true },
  },
  {
    id: 'prod_008',
    name: 'Urban Art Sticker Pack',
    slug: 'urban-art-sticker-pack',
    category: 'Accessories',
    price: 12.99,
    description: 'A set of 10 high-quality vinyl stickers featuring designs from contemporary urban artists.',
    imageId: 'sticker-1',
    customizationOptions: { text: false, colors: false },
  },
  {
    id: 'prod_009',
    name: 'Flow Yoga Mat',
    slug: 'flow-yoga-mat',
    category: 'Sporting Gear',
    price: 54.99,
    description: 'Find your flow in style. This yoga mat features a beautiful, minimalist pattern. Customizable color.',
    imageId: 'yoga-mat-1',
    customizationOptions: { text: false, colors: true },
  },
  {
    id: 'prod_010',
    name: 'The Commuter Gym Bag',
    slug: 'the-commuter-gym-bag',
    category: 'Sporting Gear',
    price: 64.99,
    description: 'Durable and spacious, this gym bag has compartments for all your essentials and a sleek, modern design.',
    imageId: 'gym-bag-1',
    customizationOptions: { text: true, colors: true },
  },
  {
    id: 'prod_011',
    name: 'Creative Space Mouse Pad',
    slug: 'creative-space-mouse-pad',
    category: 'Office',
    price: 28.99,
    description: 'A large, high-quality mouse pad with an inspiring artistic design to elevate your workspace.',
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
