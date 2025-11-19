import notifee, { AndroidImportance, TriggerType, RepeatFrequency, TimestampTrigger } from '@notifee/react-native';
import { Medicine, TimeOfDay } from '../types';

class NotificationService {
  constructor() {
    this.createChannel();
  }

  async createChannel() {
    await notifee.createChannel({
      id: 'medicine-reminders',
      name: 'Medicine Reminders',
      importance: AndroidImportance.HIGH,
      sound: 'default',
    });
  }

  async requestPermission() {
    await notifee.requestPermission();
  }

  async scheduleMedicineReminders(medicine: Medicine) {
    const { timesOfDay, name, dosage, startDate } = medicine;
    
    // Map times to hours (simplified for demo)
    const timeMap: Record<TimeOfDay, number> = {
      morning: 8,   // 8:00 AM
      afternoon: 13, // 1:00 PM
      evening: 18,   // 6:00 PM
      night: 21,     // 9:00 PM
    };

    for (const time of timesOfDay) {
      const hour = timeMap[time];
      
      // Create a trigger
      const date = new Date(Date.now());
      date.setHours(hour, 0, 0, 0);
      
      // If time has passed for today, schedule for tomorrow
      if (date.getTime() <= Date.now()) {
        date.setDate(date.getDate() + 1);
      }

      const trigger: TimestampTrigger = {
        type: TriggerType.TIMESTAMP,
        timestamp: date.getTime(),
        repeatFrequency: RepeatFrequency.DAILY, // Repeat daily
        alarmManager: true, // Allow waking up device on Android
      };

      await notifee.createTriggerNotification(
        {
          title: `Time to take ${name}`,
          body: `Take ${dosage} - ${medicine.relationToFood} food`,
          android: {
            channelId: 'medicine-reminders',
            pressAction: {
              id: 'default',
            },
          },
          ios: {
            sound: 'default',
          },
        },
        trigger,
      );
    }
  }

  async cancelAllNotifications() {
    await notifee.cancelAllNotifications();
  }
}

export const notificationService = new NotificationService();
