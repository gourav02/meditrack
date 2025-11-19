import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useEffect } from 'react';
import { useMedicineStore } from '../store/useMedicineStore';
import { firestoreService } from '../services/firestoreService';
import { COLORS, SPACING } from '../constants/theme';
import { MedicineCard } from '../components/MedicineCard';
import { Button } from '../components/Button';

export const DashboardScreen = ({ navigation }: any) => {
  const { medicines, setMedicines } = useMedicineStore();

  useEffect(() => {
    // Subscribe to real-time updates
    const unsubscribe = firestoreService.subscribeToMedicines((remoteMedicines) => {
      if (remoteMedicines.length > 0) {
        setMedicines(remoteMedicines);
      }
    });
    return () => unsubscribe();
  }, [setMedicines]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Medicines</Text>
        <Button 
          title="+ Add" 
          onPress={() => navigation.navigate('AddMedicine')} 
          style={styles.addButton}
        />
      </View>
      
      {medicines.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No medicines added yet.</Text>
          <Text style={styles.emptySubtext}>Tap "+ Add" to get started.</Text>
        </View>
      ) : (
        <FlatList
          data={medicines}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MedicineCard medicine={item} />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light.background,
    padding: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    marginTop: SPACING.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.light.text,
  },
  addButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.light.text,
    marginBottom: SPACING.sm,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.light.textSecondary,
  },
});
