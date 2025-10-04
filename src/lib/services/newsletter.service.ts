import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { NewsletterSubscriber } from '@/lib/types';

const NEWSLETTER_COLLECTION = 'newsletter_subscribers';

export class NewsletterService {
  /**
   * Subscribe to newsletter
   */
  static async subscribe(email: string): Promise<NewsletterSubscriber> {
    try {
      // Check if already subscribed
      const existing = await this.getSubscriberByEmail(email);

      if (existing) {
        if (existing.status === 'unsubscribed') {
          // Resubscribe
          const docRef = doc(db, NEWSLETTER_COLLECTION, existing.id);
          await updateDoc(docRef, {
            status: 'active',
            subscribedAt: Timestamp.now(),
          });

          const docSnap = await getDoc(docRef);
          return {
            id: docSnap.id,
            ...docSnap.data(),
          } as NewsletterSubscriber;
        }

        // Already subscribed
        return existing;
      }

      // New subscription
      const subscriberData = {
        email,
        status: 'active' as const,
        subscribedAt: Timestamp.now(),
      };

      const docRef = await addDoc(collection(db, NEWSLETTER_COLLECTION), subscriberData);
      const docSnap = await getDoc(docRef);

      return {
        id: docRef.id,
        ...docSnap.data(),
      } as NewsletterSubscriber;
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
      throw new Error('Failed to subscribe to newsletter');
    }
  }

  /**
   * Unsubscribe from newsletter
   */
  static async unsubscribe(email: string): Promise<void> {
    try {
      const subscriber = await this.getSubscriberByEmail(email);

      if (!subscriber) {
        throw new Error('Subscriber not found');
      }

      const docRef = doc(db, NEWSLETTER_COLLECTION, subscriber.id);
      await updateDoc(docRef, {
        status: 'unsubscribed',
        unsubscribedAt: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error unsubscribing from newsletter:', error);
      throw new Error('Failed to unsubscribe from newsletter');
    }
  }

  /**
   * Get subscriber by email
   */
  static async getSubscriberByEmail(email: string): Promise<NewsletterSubscriber | null> {
    try {
      const q = query(
        collection(db, NEWSLETTER_COLLECTION),
        where('email', '==', email)
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return {
          id: doc.id,
          ...doc.data(),
        } as NewsletterSubscriber;
      }

      return null;
    } catch (error) {
      console.error('Error fetching subscriber:', error);
      return null;
    }
  }

  /**
   * Get all active subscribers
   */
  static async getActiveSubscribers(): Promise<NewsletterSubscriber[]> {
    try {
      const q = query(
        collection(db, NEWSLETTER_COLLECTION),
        where('status', '==', 'active')
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as NewsletterSubscriber[];
    } catch (error) {
      console.error('Error fetching active subscribers:', error);
      throw new Error('Failed to fetch subscribers');
    }
  }

  /**
   * Get subscriber count
   */
  static async getSubscriberCount(): Promise<{ active: number; total: number }> {
    try {
      const allSnapshot = await getDocs(collection(db, NEWSLETTER_COLLECTION));
      const activeSnapshot = await getDocs(
        query(
          collection(db, NEWSLETTER_COLLECTION),
          where('status', '==', 'active')
        )
      );

      return {
        active: activeSnapshot.size,
        total: allSnapshot.size,
      };
    } catch (error) {
      console.error('Error fetching subscriber count:', error);
      throw new Error('Failed to fetch subscriber count');
    }
  }
}
