import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigation } from '@react-navigation/native';
import uuid from 'react-native-uuid';

import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { COLORS, SPACING } from '../constants/theme';
import { useMedicineStore } from '../store/useMedicineStore';
import { Medicine, TimeOfDay, RelationToFood } from '../types';
import { parseMedicineText } from '../services/geminiService';
import { notificationService } from '../services/notificationService';

const medicineSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  dosage: z.string().min(1, 'Dosage is required'),
  quantity: z.string().transform((val) => parseInt(val, 10)).refine((val) => !isNaN(val), 'Must be a number'),
  durationDays: z.string().transform((val) => parseInt(val, 10)).refine((val) => !isNaN(val), 'Must be a number'),
  frequency: z.enum(['daily', 'weekly', 'as_needed']),
  relationToFood: z.enum(['before', 'after', 'with', 'none']),
  // Simplified for the form, we'll handle arrays differently in a real UI
  morning: z.boolean(),
  afternoon: z.boolean(),
  evening: z.boolean(),
  night: z.boolean(),
});

type MedicineFormValues = z.infer<typeof medicineSchema>;

export const AddMedicineScreen = ({ route }: any) => {
  const navigation = useNavigation();
  const addMedicine = useMedicineStore((state) => state.addMedicine);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const { control, handleSubmit, setValue, formState: { errors } } = useForm<any>({
    resolver: zodResolver(medicineSchema),
    defaultValues: {
      name: '',
      dosage: '',
      quantity: '',
      durationDays: '',
      frequency: 'daily',
      relationToFood: 'after',
      morning: true,
      afternoon: false,
      evening: false,
      night: false,
    },
  });

  useEffect(() => {
    if (route.params?.scannedText) {
      analyzeText(route.params.scannedText);
    }
  }, [route.params?.scannedText]);

  const analyzeText = async (text: string) => {
    try {
      setIsAnalyzing(true);
      const data = await parseMedicineText(text);
      
      setValue('name', data.name || '');
      setValue('dosage', data.dosage || '');
      setValue('quantity', data.quantity?.toString() || '10');
      setValue('durationDays', data.durationDays?.toString() || '7');
      setValue('frequency', data.frequency || 'daily');
      setValue('relationToFood', data.relationToFood || 'after');
      
      if (data.timesOfDay) {
        setValue('morning', data.timesOfDay.includes('morning'));
        setValue('afternoon', data.timesOfDay.includes('afternoon'));
        setValue('evening', data.timesOfDay.includes('evening'));
        setValue('night', data.timesOfDay.includes('night'));
      }
      
      Alert.alert('AI Analysis', 'Form pre-filled from prescription!');
    } catch (error) {
      Alert.alert('Error', 'Failed to analyze text');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const onSubmit = (data: MedicineFormValues) => {
    const timesOfDay: TimeOfDay[] = [];
    if (data.morning) timesOfDay.push('morning');
    if (data.afternoon) timesOfDay.push('afternoon');
    if (data.evening) timesOfDay.push('evening');
    if (data.night) timesOfDay.push('night');

    if (timesOfDay.length === 0) {
      Alert.alert('Error', 'Please select at least one time of day');
      return;
    }

    const newMedicine: Medicine = {
      id: uuid.v4() as string,
      name: data.name,
      dosage: data.dosage,
      quantity: parseInt(data.quantity.toString(), 10),
      durationDays: parseInt(data.durationDays.toString(), 10),
      frequency: data.frequency,
      relationToFood: data.relationToFood,
      timesOfDay,
      startDate: new Date().toISOString(),
    };

    addMedicine(newMedicine);
    
    // Schedule notifications
    notificationService.scheduleMedicineReminders(newMedicine);

    Alert.alert('Success', 'Medicine added and reminders set!', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Add Medicine</Text>
        <Button 
          title="Scan Prescription" 
          variant="secondary" 
          onPress={() => navigation.navigate('Camera' as never)}
          style={styles.scanButton}
        />
      </View>

      {isAnalyzing && <ActivityIndicator size="large" color={COLORS.light.primary} style={styles.loader} />}

      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Medicine Name"
            placeholder="e.g. Paracetamol"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.name?.message as string}
          />
        )}
      />

      <Controller
        control={control}
        name="dosage"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Dosage"
            placeholder="e.g. 500mg"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.dosage?.message as string}
          />
        )}
      />

      <View style={styles.row}>
        <View style={styles.half}>
          <Controller
            control={control}
            name="quantity"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Quantity"
                placeholder="e.g. 10"
                keyboardType="numeric"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value?.toString()}
                error={errors.quantity?.message as string}
              />
            )}
          />
        </View>
        <View style={styles.half}>
          <Controller
            control={control}
            name="durationDays"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Duration (Days)"
                placeholder="e.g. 7"
                keyboardType="numeric"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value?.toString()}
                error={errors.durationDays?.message as string}
              />
            )}
          />
        </View>
      </View>

      {/* Simplified Time Selection - In a real app, use Checkboxes or Chips */}
      <Text style={styles.sectionLabel}>Times of Day</Text>
      <View style={styles.row}>
        {['morning', 'afternoon', 'evening', 'night'].map((time) => (
          <Controller
            key={time}
            control={control}
            name={time as keyof MedicineFormValues}
            render={({ field: { onChange, value } }) => (
              <Button
                title={time.charAt(0).toUpperCase() + time.slice(1)}
                variant={value ? 'primary' : 'outline'}
                onPress={() => onChange(!value)}
                style={styles.timeButton}
              />
            )}
          />
        ))}
      </View>

      <Button title="Save Medicine" onPress={handleSubmit(onSubmit)} style={styles.submitButton} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light.background,
  },
  content: {
    padding: SPACING.md,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.light.text,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  scanButton: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  loader: {
    marginBottom: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  half: {
    width: '48%',
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.light.text,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  timeButton: {
    width: '48%',
    marginBottom: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  submitButton: {
    marginTop: SPACING.xl,
  },
});
