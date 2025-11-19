import auth from '@react-native-firebase/auth';
import { useUserStore } from '../store/useUserStore';

class AuthService {
  constructor() {
    // Listen for auth state changes
    auth().onAuthStateChanged((user) => {
      if (user) {
        useUserStore.getState().setUser({
          id: user.uid,
          email: user.email || '',
          displayName: user.displayName || undefined,
          photoURL: user.photoURL || undefined,
        });
      } else {
        useUserStore.getState().setUser(null);
      }
      useUserStore.getState().setLoading(false);
    });
  }

  async signIn(email: string, pass: string) {
    try {
      await auth().signInWithEmailAndPassword(email, pass);
    } catch (error) {
      console.error('Sign In Error:', error);
      throw error;
    }
  }

  async signUp(email: string, pass: string) {
    try {
      await auth().createUserWithEmailAndPassword(email, pass);
    } catch (error) {
      console.error('Sign Up Error:', error);
      throw error;
    }
  }

  async signOut() {
    try {
      await auth().signOut();
    } catch (error) {
      console.error('Sign Out Error:', error);
      throw error;
    }
  }
}

export const authService = new AuthService();
