import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Medicine } from '../types';
import { COLORS, SPACING } from '../constants/theme';

interface MedicineCardProps {
  medicine: Medicine;
  onPress?: () => void;
}

export const MedicineCard = ({ medicine, onPress }: MedicineCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.name}>{medicine.name}</Text>
        <Text style={styles.dosage}>{medicine.dosage}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.detailText}>
          {medicine.timesOfDay.map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(', ')}
        </Text>
        <Text style={styles.detailText}>{medicine.relationToFood} food</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.stock}>Stock: {medicine.quantity}</Text>
        <Text style={styles.duration}>{medicine.durationDays} days left</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.light.card,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.light.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.light.text,
  },
  dosage: {
    fontSize: 16,
    color: COLORS.light.primary,
    fontWeight: '600',
  },
  details: {
    marginBottom: SPACING.sm,
  },
  detailText: {
    fontSize: 14,
    color: COLORS.light.textSecondary,
    marginBottom: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.light.border,
    paddingTop: SPACING.sm,
    marginTop: SPACING.sm,
  },
  stock: {
    fontSize: 12,
    color: COLORS.light.textSecondary,
  },
  duration: {
    fontSize: 12,
    color: COLORS.light.textSecondary,
  },
});
