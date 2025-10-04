import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp,
  QueryConstraint,
  writeBatch,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Order, OrderStatus, PaymentStatus, OrderFilters } from '@/lib/types';
import { ProductsService } from './products.service';

const ORDERS_COLLECTION = 'orders';

export class OrdersService {
  /**
   * Create a new order
   */
  static async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    try {
      const now = Timestamp.now();
      const batch = writeBatch(db);

      // Create order
      const orderRef = doc(collection(db, ORDERS_COLLECTION));
      const newOrder = {
        ...orderData,
        createdAt: now,
        updatedAt: now,
      };

      batch.set(orderRef, newOrder);

      // Update product stock for each item
      for (const item of orderData.items) {
        await ProductsService.updateStock(item.productId, -item.quantity);
      }

      await batch.commit();

      const orderDoc = await getDoc(orderRef);
      return {
        id: orderRef.id,
        ...orderDoc.data(),
      } as Order;
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Failed to create order');
    }
  }

  /**
   * Get order by ID
   */
  static async getOrderById(id: string): Promise<Order | null> {
    try {
      const docRef = doc(db, ORDERS_COLLECTION, id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data(),
        } as Order;
      }

      return null;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw new Error('Failed to fetch order');
    }
  }

  /**
   * Get orders with filters
   */
  static async getOrders(filters?: OrderFilters): Promise<Order[]> {
    try {
      const constraints: QueryConstraint[] = [];

      if (filters?.status && filters.status.length > 0) {
        constraints.push(where('status', 'in', filters.status));
      }

      if (filters?.customerId) {
        constraints.push(where('userId', '==', filters.customerId));
      }

      if (filters?.dateFrom) {
        constraints.push(where('createdAt', '>=', Timestamp.fromDate(filters.dateFrom)));
      }

      if (filters?.dateTo) {
        constraints.push(where('createdAt', '<=', Timestamp.fromDate(filters.dateTo)));
      }

      constraints.push(orderBy('createdAt', 'desc'));

      const q = query(collection(db, ORDERS_COLLECTION), ...constraints);
      const snapshot = await getDocs(q);

      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[];
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw new Error('Failed to fetch orders');
    }
  }

  /**
   * Get orders by user ID
   */
  static async getOrdersByUserId(userId: string): Promise<Order[]> {
    try {
      const q = query(
        collection(db, ORDERS_COLLECTION),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[];
    } catch (error) {
      console.error('Error fetching user orders:', error);
      throw new Error('Failed to fetch orders');
    }
  }

  /**
   * Get orders by email (for guest checkouts)
   */
  static async getOrdersByEmail(email: string): Promise<Order[]> {
    try {
      const q = query(
        collection(db, ORDERS_COLLECTION),
        where('customerEmail', '==', email),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[];
    } catch (error) {
      console.error('Error fetching orders by email:', error);
      throw new Error('Failed to fetch orders');
    }
  }

  /**
   * Update order status
   */
  static async updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
    try {
      const docRef = doc(db, ORDERS_COLLECTION, id);
      await updateDoc(docRef, {
        status,
        updatedAt: Timestamp.now(),
      });

      const docSnap = await getDoc(docRef);
      return {
        id: docSnap.id,
        ...docSnap.data(),
      } as Order;
    } catch (error) {
      console.error('Error updating order status:', error);
      throw new Error('Failed to update order status');
    }
  }

  /**
   * Update payment status
   */
  static async updatePaymentStatus(id: string, paymentStatus: PaymentStatus): Promise<Order> {
    try {
      const docRef = doc(db, ORDERS_COLLECTION, id);
      await updateDoc(docRef, {
        paymentStatus,
        updatedAt: Timestamp.now(),
      });

      const docSnap = await getDoc(docRef);
      return {
        id: docSnap.id,
        ...docSnap.data(),
      } as Order;
    } catch (error) {
      console.error('Error updating payment status:', error);
      throw new Error('Failed to update payment status');
    }
  }

  /**
   * Add tracking number to order
   */
  static async addTrackingNumber(id: string, trackingNumber: string): Promise<Order> {
    try {
      const docRef = doc(db, ORDERS_COLLECTION, id);
      await updateDoc(docRef, {
        trackingNumber,
        status: 'shipped',
        updatedAt: Timestamp.now(),
      });

      const docSnap = await getDoc(docRef);
      return {
        id: docSnap.id,
        ...docSnap.data(),
      } as Order;
    } catch (error) {
      console.error('Error adding tracking number:', error);
      throw new Error('Failed to add tracking number');
    }
  }

  /**
   * Cancel order
   */
  static async cancelOrder(id: string): Promise<Order> {
    try {
      const order = await this.getOrderById(id);
      if (!order) {
        throw new Error('Order not found');
      }

      // Restore stock for cancelled order
      const batch = writeBatch(db);
      for (const item of order.items) {
        await ProductsService.updateStock(item.productId, item.quantity);
      }

      const docRef = doc(db, ORDERS_COLLECTION, id);
      batch.update(docRef, {
        status: 'cancelled' as OrderStatus,
        updatedAt: Timestamp.now(),
      });

      await batch.commit();

      const docSnap = await getDoc(docRef);
      return {
        id: docSnap.id,
        ...docSnap.data(),
      } as Order;
    } catch (error) {
      console.error('Error cancelling order:', error);
      throw new Error('Failed to cancel order');
    }
  }

  /**
   * Get order statistics
   */
  static async getOrderStats(dateFrom?: Date, dateTo?: Date) {
    try {
      const constraints: QueryConstraint[] = [];

      if (dateFrom) {
        constraints.push(where('createdAt', '>=', Timestamp.fromDate(dateFrom)));
      }

      if (dateTo) {
        constraints.push(where('createdAt', '<=', Timestamp.fromDate(dateTo)));
      }

      const q = query(collection(db, ORDERS_COLLECTION), ...constraints);
      const snapshot = await getDocs(q);

      const orders = snapshot.docs.map((doc) => doc.data()) as Order[];

      const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
      const totalOrders = orders.length;
      const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

      const statusCounts = orders.reduce((acc, order) => {
        acc[order.status] = (acc[order.status] || 0) + 1;
        return acc;
      }, {} as Record<OrderStatus, number>);

      return {
        totalRevenue,
        totalOrders,
        averageOrderValue,
        statusCounts,
      };
    } catch (error) {
      console.error('Error fetching order stats:', error);
      throw new Error('Failed to fetch order statistics');
    }
  }
}
