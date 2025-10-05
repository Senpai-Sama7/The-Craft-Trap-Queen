/*
This script is a one-time operation to seed the Firestore database with initial product data.
To execute, run the following command from the project root:

`npx tsx scripts/seed-firestore.ts`

Prerequisites:
- Ensure you have a `firebase.ts` file configured with your Firebase project credentials.
- Your Firebase project must have Firestore enabled.
- Make sure your Firebase security rules allow writes to the `products` collection from your environment.
*/

import { collection, writeBatch, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { products as localProducts } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const seedDatabase = async () => {
  console.log('Starting to seed the database...');

  const productsCollectionRef = collection(db, 'products');
  const batch = writeBatch(db);

  localProducts.forEach((product) => {
    const docRef = doc(productsCollectionRef, product.id);
    const image = PlaceHolderImages.find(img => img.id === product.imageId);

    const newProductData = {
      ...product,
      stock: Math.floor(Math.random() * 100) + 1, // Random stock between 1 and 100
      isActive: true, // All seeded products are active
      imageUrl: image ? image.imageUrl : `https://placehold.co/600x400?text=${encodeURIComponent(product.name)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    batch.set(docRef, newProductData);
  });

  try {
    await batch.commit();
    console.log(`Successfully seeded ${localProducts.length} products.`);
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

seedDatabase();
