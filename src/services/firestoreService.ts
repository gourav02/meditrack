import firestore from '@react-native-firebase/firestore';
import { Medicine } from '../types';
import { useUserStore } from '../store/useUserStore';

class FirestoreService {
  get collection() {
    const userId = useUserStore.getState().user?.id;
    if (!userId) return null;
    return firestore().collection('users').doc(userId).collection('medicines');
  }

  async addMedicine(medicine: Medicine) {
    const ref = this.collection;
    if (!ref) return;
    await ref.doc(medicine.id).set(medicine);
  }

  async updateMedicine(id: string, updates: Partial<Medicine>) {
    const ref = this.collection;
    if (!ref) return;
    await ref.doc(id).update(updates);
  }

  async deleteMedicine(id: string) {
    const ref = this.collection;
    if (!ref) return;
    await ref.doc(id).delete();
  }

  async getMedicines(): Promise<Medicine[]> {
    const ref = this.collection;
    if (!ref) return [];
    const snapshot = await ref.get();
    return snapshot.docs.map(doc => doc.data() as Medicine);
  }
  
  // Real-time sync listener
  subscribeToMedicines(onUpdate: (medicines: Medicine[]) => void) {
    const ref = this.collection;
    if (!ref) return () => {};
    
    return ref.onSnapshot(snapshot => {
      const medicines = snapshot.docs.map(doc => doc.data() as Medicine);
      onUpdate(medicines);
    });
  }
}

export const firestoreService = new FirestoreService();
