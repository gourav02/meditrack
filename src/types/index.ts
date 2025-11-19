export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';
export type RelationToFood = 'before' | 'after' | 'with' | 'none';

export interface Medicine {
  id: string;
  name: string;
  dosage: string; // e.g., "500mg"
  quantity: number; // current stock
  timesOfDay: TimeOfDay[];
  relationToFood: RelationToFood;
  durationDays: number;
  startDate: string; // ISO date string
  frequency: 'daily' | 'weekly' | 'as_needed'; // Simplified for now
  notes?: string;
}

export interface User {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
}
