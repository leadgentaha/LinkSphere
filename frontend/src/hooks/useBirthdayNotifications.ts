import { useEffect, useRef } from 'react';
import { LocalNotifications } from '@capacitor/local-notifications';
import { usePeopleStore } from '../stores/peopleStore';
import { useSettingsStore } from '../stores/settingsStore';
import { calculateBirthdayInfo } from '../utils/birthday';
import { Capacitor } from '@capacitor/core';

const NOTIFICATION_START_HOUR = 13; // 1 PM
const NOTIFICATION_END_HOUR = 19;   // 7 PM
const CHECK_INTERVAL = 60 * 1000;   // Check every minute

/**
 * Checks if the current time is within the allowed notification window (1 PM - 7 PM).
 */
function isWithinNotificationWindow(): boolean {
  const now = new Date();
  const hour = now.getHours();
  return hour >= NOTIFICATION_START_HOUR && hour < NOTIFICATION_END_HOUR;
}

/**
 * Requests permission to send local notifications on the device.
 */
async function requestNotificationPermission(): Promise<boolean> {
  try {
    const { display } = await LocalNotifications.requestPermissions();
    return display === 'granted';
  } catch {
    return false;
  }
}

/**
 * Sends a device local notification for a person's upcoming birthday.
 */
async function sendBirthdayNotification(personId: string, name: string): Promise<void> {
  try {
    await LocalNotifications.schedule({
      notifications: [
        {
          title: '🎂 Upcoming Birthday!',
          body: `${name}'s birthday is tomorrow! Don't forget to wish them.`,
          id: Math.abs(
            `${personId}-${new Date().toDateString()}`.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
          ),
          schedule: { at: new Date() },
          sound: undefined,
          attachments: undefined,
          actionTypeId: '',
          extra: { personId },
        },
      ],
    });
  } catch (error) {
    console.error('Failed to send local notification:', error);
  }
}

/**
 * Hook that checks for tomorrow's birthdays and sends device local notifications
 * between 1 PM and 7 PM. Only sends each notification once per day.
 * Uses Capacitor Local Notifications for real device notification tray alerts.
 */
export function useBirthdayNotifications() {
  const people = usePeopleStore((s) => s.people);
  const birthdayNotifications = useSettingsStore((s) => s.settings.birthdayNotifications);
  const notifiedTodayRef = useRef<Set<string>>(new Set());
  const permissionRequestedRef = useRef(false);

  useEffect(() => {
    // Only run on native (Capacitor) platforms, not in browser
    if (!Capacitor.isNativePlatform()) {
      return;
    }

    // Reset the notified set at the start of each day
    const resetInterval = setInterval(() => {
      const now = new Date();
      if (now.getHours() === 0 && now.getMinutes() === 0) {
        notifiedTodayRef.current.clear();
      }
    }, CHECK_INTERVAL);

    const checkBirthdays = async () => {
      // Don't proceed if notifications are disabled in settings
      if (!birthdayNotifications) {
        return;
      }

      // Only send notifications within the 1 PM - 7 PM window
      if (!isWithinNotificationWindow()) {
        return;
      }

      // Request permission once
      if (!permissionRequestedRef.current) {
        const hasPermission = await requestNotificationPermission();
        permissionRequestedRef.current = true;
        if (!hasPermission) {
          return;
        }
      }

      const today = new Date();

      people.forEach((person) => {
        if (!person.birthday) return;

        const info = calculateBirthdayInfo(person.birthday);
        if (!info) return;

        // Check if birthday is tomorrow
        if (info.isTomorrow) {
          // Use a unique key per person per day to avoid duplicate notifications
          const notificationKey = `${person.id}-${today.toDateString()}`;
          if (!notifiedTodayRef.current.has(notificationKey)) {
            sendBirthdayNotification(person.id, person.name);
            notifiedTodayRef.current.add(notificationKey);
          }
        }
      });
    };

    // Initial check
    checkBirthdays();

    // Periodic check
    const interval = setInterval(checkBirthdays, CHECK_INTERVAL);

    return () => {
      clearInterval(resetInterval);
      clearInterval(interval);
    };
  }, [people, birthdayNotifications]);
}
