import { useMedicineStore } from '../src/store/useMedicineStore';
import { Medicine } from '../src/types';

// Mock MMKV
jest.mock('react-native-mmkv', () => ({
  MMKV: jest.fn().mockImplementation(() => ({
    getString: jest.fn(),
    set: jest.fn(),
  })),
}));

// Mock Firestore Service
jest.mock('../src/services/firestoreService', () => ({
  firestoreService: {
    addMedicine: jest.fn(),
    deleteMedicine: jest.fn(),
    updateMedicine: jest.fn(),
  },
}));

describe('Medicine Store', () => {
  beforeEach(() => {
    useMedicineStore.setState({ medicines: [] });
  });

  it('should add a medicine', () => {
    const medicine: Medicine = {
      id: '1',
      name: 'Test Med',
      dosage: '100mg',
      quantity: 10,
      timesOfDay: ['morning'],
      relationToFood: 'after',
      durationDays: 5,
      startDate: '2023-01-01',
      frequency: 'daily',
    };

    useMedicineStore.getState().addMedicine(medicine);

    expect(useMedicineStore.getState().medicines).toHaveLength(1);
    expect(useMedicineStore.getState().medicines[0]).toEqual(medicine);
  });

  it('should remove a medicine', () => {
    const medicine: Medicine = {
      id: '1',
      name: 'Test Med',
      dosage: '100mg',
      quantity: 10,
      timesOfDay: ['morning'],
      relationToFood: 'after',
      durationDays: 5,
      startDate: '2023-01-01',
      frequency: 'daily',
    };

    useMedicineStore.getState().addMedicine(medicine);
    useMedicineStore.getState().removeMedicine('1');

    expect(useMedicineStore.getState().medicines).toHaveLength(0);
  });
});
