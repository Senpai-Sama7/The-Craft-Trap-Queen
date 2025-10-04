import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  DocumentSnapshot,
  QueryConstraint,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product, ProductFilters, PaginatedResponse, ProductFormData } from '@/lib/types';

const PRODUCTS_COLLECTION = 'products';

export class ProductsService {
  /**
   * Get all products with optional filters
   */
  static async getProducts(filters?: ProductFilters): Promise<Product[]> {
    try {
      const constraints: QueryConstraint[] = [];

      if (filters?.categories && filters.categories.length > 0) {
        constraints.push(where('category', 'in', filters.categories));
      }

      if (filters?.minPrice !== undefined) {
        constraints.push(where('price', '>=', filters.minPrice));
      }

      if (filters?.maxPrice !== undefined) {
        constraints.push(where('price', '<=', filters.maxPrice));
      }

      if (filters?.inStock) {
        constraints.push(where('stock', '>', 0));
      }

      constraints.push(where('isActive', '==', true));
      constraints.push(orderBy('createdAt', 'desc'));

      const q = query(collection(db, PRODUCTS_COLLECTION), ...constraints);
      const snapshot = await getDocs(q);

      let products = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Product[];

      // Filter by search if provided (client-side filtering for text search)
      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        products = products.filter(
          (p) =>
            p.name.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower)
        );
      }

      return products;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to fetch products');
    }
  }

  /**
   * Get products with pagination
   */
  static async getProductsPaginated(
    pageSize: number = 12,
    lastDoc?: DocumentSnapshot
  ): Promise<PaginatedResponse<Product>> {
    try {
      const constraints: QueryConstraint[] = [
        where('isActive', '==', true),
        orderBy('createdAt', 'desc'),
        limit(pageSize + 1), // Fetch one extra to check if there are more
      ];

      if (lastDoc) {
        constraints.push(startAfter(lastDoc));
      }

      const q = query(collection(db, PRODUCTS_COLLECTION), ...constraints);
      const snapshot = await getDocs(q);

      const hasMore = snapshot.docs.length > pageSize;
      const products = snapshot.docs
        .slice(0, pageSize)
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Product[];

      return {
        items: products,
        total: products.length,
        page: 1,
        pageSize,
        hasMore,
      };
    } catch (error) {
      console.error('Error fetching paginated products:', error);
      throw new Error('Failed to fetch products');
    }
  }

  /**
   * Get a single product by ID
   */
  static async getProductById(id: string): Promise<Product | null> {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data(),
        } as Product;
      }

      return null;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw new Error('Failed to fetch product');
    }
  }

  /**
   * Get a single product by slug
   */
  static async getProductBySlug(slug: string): Promise<Product | null> {
    try {
      const q = query(
        collection(db, PRODUCTS_COLLECTION),
        where('slug', '==', slug),
        limit(1)
      );
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return {
          id: doc.id,
          ...doc.data(),
        } as Product;
      }

      return null;
    } catch (error) {
      console.error('Error fetching product by slug:', error);
      throw new Error('Failed to fetch product');
    }
  }

  /**
   * Create a new product
   */
  static async createProduct(productData: ProductFormData): Promise<Product> {
    try {
      const now = Timestamp.now();
      const newProduct = {
        ...productData,
        isActive: productData.isActive ?? true,
        stock: productData.stock ?? 0,
        createdAt: now,
        updatedAt: now,
      };

      const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), newProduct);
      const docSnap = await getDoc(docRef);

      return {
        id: docRef.id,
        ...docSnap.data(),
      } as Product;
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Failed to create product');
    }
  }

  /**
   * Update an existing product
   */
  static async updateProduct(
    id: string,
    productData: Partial<ProductFormData>
  ): Promise<Product> {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, id);
      const updateData = {
        ...productData,
        updatedAt: Timestamp.now(),
      };

      await updateDoc(docRef, updateData);
      const docSnap = await getDoc(docRef);

      return {
        id: docSnap.id,
        ...docSnap.data(),
      } as Product;
    } catch (error) {
      console.error('Error updating product:', error);
      throw new Error('Failed to update product');
    }
  }

  /**
   * Delete a product (soft delete by setting isActive to false)
   */
  static async deleteProduct(id: string): Promise<void> {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, id);
      await updateDoc(docRef, {
        isActive: false,
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error deleting product:', error);
      throw new Error('Failed to delete product');
    }
  }

  /**
   * Hard delete a product (permanently remove from database)
   */
  static async hardDeleteProduct(id: string): Promise<void> {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error hard deleting product:', error);
      throw new Error('Failed to delete product');
    }
  }

  /**
   * Update product stock
   */
  static async updateStock(id: string, quantity: number): Promise<void> {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, id);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        throw new Error('Product not found');
      }

      const currentStock = (docSnap.data() as Product).stock;
      const newStock = currentStock + quantity;

      if (newStock < 0) {
        throw new Error('Insufficient stock');
      }

      await updateDoc(docRef, {
        stock: newStock,
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error updating stock:', error);
      throw error;
    }
  }

  /**
   * Get products by category
   */
  static async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const q = query(
        collection(db, PRODUCTS_COLLECTION),
        where('category', '==', category),
        where('isActive', '==', true),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Product[];
    } catch (error) {
      console.error('Error fetching products by category:', error);
      throw new Error('Failed to fetch products');
    }
  }
}
