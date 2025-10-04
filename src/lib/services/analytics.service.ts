import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp,
  increment,
} from 'firebase/firestore';
import { logEvent, setUserProperties } from 'firebase/analytics';
import { db, analytics } from '@/lib/firebase';
import { AnalyticsData, ProductAnalytics } from '@/lib/types';

const ANALYTICS_COLLECTION = 'analytics';
const PRODUCT_ANALYTICS_COLLECTION = 'product_analytics';

export class AnalyticsService {
  /**
   * Log page view
   */
  static logPageView(pagePath: string, pageTitle: string): void {
    if (analytics) {
      logEvent(analytics, 'page_view', {
        page_path: pagePath,
        page_title: pageTitle,
      });
    }
  }

  /**
   * Log product view
   */
  static async logProductView(productId: string, productName: string): Promise<void> {
    try {
      if (analytics) {
        logEvent(analytics, 'view_item', {
          items: [{ id: productId, name: productName }],
        });
      }

      // Update product analytics
      const docRef = doc(db, PRODUCT_ANALYTICS_COLLECTION, productId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        await updateDoc(docRef, {
          views: increment(1),
        });
      } else {
        await setDoc(docRef, {
          productId,
          views: 1,
          addedToCart: 0,
          purchased: 0,
          revenue: 0,
        });
      }
    } catch (error) {
      console.error('Error logging product view:', error);
    }
  }

  /**
   * Log add to cart
   */
  static async logAddToCart(productId: string, productName: string, price: number, quantity: number): Promise<void> {
    try {
      if (analytics) {
        logEvent(analytics, 'add_to_cart', {
          items: [
            {
              id: productId,
              name: productName,
              price,
              quantity,
            },
          ],
          value: price * quantity,
        });
      }

      // Update product analytics
      const docRef = doc(db, PRODUCT_ANALYTICS_COLLECTION, productId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        await updateDoc(docRef, {
          addedToCart: increment(1),
        });
      } else {
        await setDoc(docRef, {
          productId,
          views: 0,
          addedToCart: 1,
          purchased: 0,
          revenue: 0,
        });
      }
    } catch (error) {
      console.error('Error logging add to cart:', error);
    }
  }

  /**
   * Log purchase
   */
  static async logPurchase(
    orderId: string,
    items: Array<{ id: string; name: string; price: number; quantity: number }>,
    total: number,
    tax: number,
    shipping: number
  ): Promise<void> {
    try {
      if (analytics) {
        logEvent(analytics, 'purchase', {
          transaction_id: orderId,
          value: total,
          tax,
          shipping,
          items,
        });
      }

      // Update product analytics for each item
      for (const item of items) {
        const docRef = doc(db, PRODUCT_ANALYTICS_COLLECTION, item.id);
        const docSnap = await getDoc(docRef);
        const revenue = item.price * item.quantity;

        if (docSnap.exists()) {
          await updateDoc(docRef, {
            purchased: increment(item.quantity),
            revenue: increment(revenue),
          });
        } else {
          await setDoc(docRef, {
            productId: item.id,
            views: 0,
            addedToCart: 0,
            purchased: item.quantity,
            revenue,
          });
        }
      }

      // Update daily analytics
      await this.updateDailyAnalytics(total, items.length);
    } catch (error) {
      console.error('Error logging purchase:', error);
    }
  }

  /**
   * Log begin checkout
   */
  static logBeginCheckout(items: Array<{ id: string; name: string; price: number; quantity: number }>, total: number): void {
    if (analytics) {
      logEvent(analytics, 'begin_checkout', {
        items,
        value: total,
      });
    }
  }

  /**
   * Set user properties
   */
  static setUserProperties(userId: string, properties: Record<string, string>): void {
    if (analytics) {
      setUserProperties(analytics, {
        user_id: userId,
        ...properties,
      });
    }
  }

  /**
   * Log custom event
   */
  static logCustomEvent(eventName: string, params?: Record<string, any>): void {
    if (analytics) {
      logEvent(analytics, eventName, params);
    }
  }

  /**
   * Update daily analytics
   */
  private static async updateDailyAnalytics(revenue: number, orderCount: number): Promise<void> {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const dateString = today.toISOString().split('T')[0];

      const docRef = doc(db, ANALYTICS_COLLECTION, dateString);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data() as AnalyticsData;
        const newRevenue = data.revenue + revenue;
        const newSales = data.sales + orderCount;
        const newAverageOrderValue = newRevenue / newSales;

        await updateDoc(docRef, {
          sales: increment(orderCount),
          revenue: increment(revenue),
          averageOrderValue: newAverageOrderValue,
        });
      } else {
        await setDoc(docRef, {
          date: dateString,
          visitors: 0,
          pageViews: 0,
          sales: orderCount,
          revenue,
          conversionRate: 0,
          averageOrderValue: revenue / orderCount,
        });
      }
    } catch (error) {
      console.error('Error updating daily analytics:', error);
    }
  }

  /**
   * Get analytics data for date range
   */
  static async getAnalyticsData(startDate: Date, endDate: Date): Promise<AnalyticsData[]> {
    try {
      const startDateString = startDate.toISOString().split('T')[0];
      const endDateString = endDate.toISOString().split('T')[0];

      const q = query(
        collection(db, ANALYTICS_COLLECTION),
        where('date', '>=', startDateString),
        where('date', '<=', endDateString),
        orderBy('date', 'asc')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as AnalyticsData[];
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      throw new Error('Failed to fetch analytics data');
    }
  }

  /**
   * Get product analytics
   */
  static async getProductAnalytics(productId: string): Promise<ProductAnalytics | null> {
    try {
      const docRef = doc(db, PRODUCT_ANALYTICS_COLLECTION, productId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return docSnap.data() as ProductAnalytics;
      }

      return null;
    } catch (error) {
      console.error('Error fetching product analytics:', error);
      return null;
    }
  }

  /**
   * Get all product analytics
   */
  static async getAllProductAnalytics(): Promise<ProductAnalytics[]> {
    try {
      const snapshot = await getDocs(collection(db, PRODUCT_ANALYTICS_COLLECTION));
      return snapshot.docs.map((doc) => doc.data()) as ProductAnalytics[];
    } catch (error) {
      console.error('Error fetching all product analytics:', error);
      throw new Error('Failed to fetch product analytics');
    }
  }

  /**
   * Get top selling products
   */
  static async getTopSellingProducts(limit: number = 10): Promise<ProductAnalytics[]> {
    try {
      const q = query(
        collection(db, PRODUCT_ANALYTICS_COLLECTION),
        orderBy('purchased', 'desc')
      );

      const snapshot = await getDocs(q);
      const products = snapshot.docs.map((doc) => doc.data()) as ProductAnalytics[];
      return products.slice(0, limit);
    } catch (error) {
      console.error('Error fetching top selling products:', error);
      throw new Error('Failed to fetch top selling products');
    }
  }
}
