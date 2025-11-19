import { create } from 'zustand';
import { Medicine } from '../types';
import { MMKV } from 'react-native-mmkv';
import { firestoreService } from '../services/firestoreService';

// @ts-ignore
export const storage = new (MMKV as any)();

interface MedicineState {
  medicines: Medicine[];
  addMedicine: (medicine: Medicine) => void;
  removeMedicine: (id: string) => void;
  updateMedicine: (id: string, updates: Partial<Medicine>) => void;
  setMedicines: (medicines: Medicine[]) => void;
}

// Helper to load from MMKV
const loadMedicines = (): Medicine[] => {
  const data = storage.getString('medicines');
  return data ? JSON.parse(data) : [];
};

export const useMedicineStore = create<MedicineState>((set) => ({
  medicines: loadMedicines(),
  addMedicine: (medicine) =>
    set((state) => {
      const newMedicines = [...state.medicines, medicine];
      storage.set('medicines', JSON.stringify(newMedicines));
      firestoreService.addMedicine(medicine); // Sync to Cloud
      return { medicines: newMedicines };
    }),
  removeMedicine: (id) =>
    set((state) => {
      const newMedicines = state.medicines.filter((m) => m.id !== id);
      storage.set('medicines', JSON.stringify(newMedicines));
      firestoreService.deleteMedicine(id); // Sync to Cloud
      return { medicines: newMedicines };
    }),
  updateMedicine: (id, updates) =>
    set((state) => {
      const newMedicines = state.medicines.map((m) =>
        m.id === id ? { ...m, ...updates } : m
      );
      storage.set('medicines', JSON.stringify(newMedicines));
      firestoreService.updateMedicine(id, updates); // Sync to Cloud
      return { medicines: newMedicines };
    }),
  setMedicines: (medicines) => {
    storage.set('medicines', JSON.stringify(medicines));
    set({ medicines });
  },
}));
