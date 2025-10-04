import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User as FirebaseUser,
  GoogleAuthProvider,
  signInWithPopup,
  updateEmail,
  updatePassword,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, Timestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User, UserRole } from '@/lib/types';

const USERS_COLLECTION = 'users';

export class AuthService {
  /**
   * Sign up with email and password
   */
  static async signUp(email: string, password: string, displayName?: string): Promise<User> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      if (displayName) {
        await updateProfile(firebaseUser, { displayName });
      }

      // Create user document in Firestore
      const now = Timestamp.now();
      const userData: Omit<User, 'id'> = {
        email: firebaseUser.email!,
        displayName: displayName || firebaseUser.displayName || undefined,
        photoURL: firebaseUser.photoURL || undefined,
        role: 'customer',
        addresses: [],
        createdAt: now,
        updatedAt: now,
      };

      await setDoc(doc(db, USERS_COLLECTION, firebaseUser.uid), userData);

      return {
        id: firebaseUser.uid,
        ...userData,
      };
    } catch (error: any) {
      console.error('Error signing up:', error);
      throw new Error(error.message || 'Failed to sign up');
    }
  }

  /**
   * Sign in with email and password
   */
  static async signIn(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      const userData = await this.getUserData(firebaseUser.uid);
      if (!userData) {
        throw new Error('User data not found');
      }

      return userData;
    } catch (error: any) {
      console.error('Error signing in:', error);
      throw new Error(error.message || 'Failed to sign in');
    }
  }

  /**
   * Sign in with Google
   */
  static async signInWithGoogle(): Promise<User> {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const firebaseUser = userCredential.user;

      // Check if user exists
      let userData = await this.getUserData(firebaseUser.uid);

      if (!userData) {
        // Create new user
        const now = Timestamp.now();
        const newUserData: Omit<User, 'id'> = {
          email: firebaseUser.email!,
          displayName: firebaseUser.displayName || undefined,
          photoURL: firebaseUser.photoURL || undefined,
          role: 'customer',
          addresses: [],
          createdAt: now,
          updatedAt: now,
        };

        await setDoc(doc(db, USERS_COLLECTION, firebaseUser.uid), newUserData);
        userData = {
          id: firebaseUser.uid,
          ...newUserData,
        };
      }

      return userData;
    } catch (error: any) {
      console.error('Error signing in with Google:', error);
      throw new Error(error.message || 'Failed to sign in with Google');
    }
  }

  /**
   * Sign out
   */
  static async signOut(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error: any) {
      console.error('Error signing out:', error);
      throw new Error(error.message || 'Failed to sign out');
    }
  }

  /**
   * Send password reset email
   */
  static async resetPassword(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error: any) {
      console.error('Error sending password reset email:', error);
      throw new Error(error.message || 'Failed to send password reset email');
    }
  }

  /**
   * Update user profile
   */
  static async updateUserProfile(
    userId: string,
    data: { displayName?: string; photoURL?: string }
  ): Promise<User> {
    try {
      const firebaseUser = auth.currentUser;
      if (!firebaseUser || firebaseUser.uid !== userId) {
        throw new Error('Unauthorized');
      }

      if (data.displayName !== undefined || data.photoURL !== undefined) {
        await updateProfile(firebaseUser, {
          displayName: data.displayName,
          photoURL: data.photoURL,
        });
      }

      const docRef = doc(db, USERS_COLLECTION, userId);
      await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now(),
      });

      const userData = await this.getUserData(userId);
      if (!userData) {
        throw new Error('User not found');
      }

      return userData;
    } catch (error: any) {
      console.error('Error updating user profile:', error);
      throw new Error(error.message || 'Failed to update profile');
    }
  }

  /**
   * Update user email
   */
  static async updateUserEmail(newEmail: string): Promise<void> {
    try {
      const firebaseUser = auth.currentUser;
      if (!firebaseUser) {
        throw new Error('No user logged in');
      }

      await updateEmail(firebaseUser, newEmail);

      const docRef = doc(db, USERS_COLLECTION, firebaseUser.uid);
      await updateDoc(docRef, {
        email: newEmail,
        updatedAt: Timestamp.now(),
      });
    } catch (error: any) {
      console.error('Error updating email:', error);
      throw new Error(error.message || 'Failed to update email');
    }
  }

  /**
   * Update user password
   */
  static async updateUserPassword(newPassword: string): Promise<void> {
    try {
      const firebaseUser = auth.currentUser;
      if (!firebaseUser) {
        throw new Error('No user logged in');
      }

      await updatePassword(firebaseUser, newPassword);
    } catch (error: any) {
      console.error('Error updating password:', error);
      throw new Error(error.message || 'Failed to update password');
    }
  }

  /**
   * Get user data from Firestore
   */
  static async getUserData(userId: string): Promise<User | null> {
    try {
      const docRef = doc(db, USERS_COLLECTION, userId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data(),
        } as User;
      }

      return null;
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
  }

  /**
   * Update user role (admin only)
   */
  static async updateUserRole(userId: string, role: UserRole): Promise<User> {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error('Unauthorized');
      }

      const currentUserData = await this.getUserData(currentUser.uid);
      if (!currentUserData || (currentUserData.role !== 'admin' && currentUserData.role !== 'super_admin')) {
        throw new Error('Unauthorized: Admin access required');
      }

      const docRef = doc(db, USERS_COLLECTION, userId);
      await updateDoc(docRef, {
        role,
        updatedAt: Timestamp.now(),
      });

      const userData = await this.getUserData(userId);
      if (!userData) {
        throw new Error('User not found');
      }

      return userData;
    } catch (error: any) {
      console.error('Error updating user role:', error);
      throw new Error(error.message || 'Failed to update user role');
    }
  }

  /**
   * Get current user
   */
  static getCurrentUser(): FirebaseUser | null {
    return auth.currentUser;
  }

  /**
   * Check if user is admin
   */
  static async isAdmin(userId: string): Promise<boolean> {
    try {
      const userData = await this.getUserData(userId);
      return userData?.role === 'admin' || userData?.role === 'super_admin';
    } catch (error) {
      console.error('Error checking admin status:', error);
      return false;
    }
  }
}
