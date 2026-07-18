import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppSettings, Backup } from '../types';

interface SettingsState {
  settings: AppSettings;
  backups: Backup[];
  
  updateSettings: (updates: Partial<AppSettings>) => void;
  addBackup: (backup: Backup) => void;
  deleteBackup: (id: string) => void;
  clearBackups: () => void;
  exportData: () => any;
  importData: (data: any) => void;
  clearAllData: () => void;
}

const defaultSettings: AppSettings = {
  theme: 'light',
  biometricEnabled: false,
  imageQuality: 80,
  autoBackupEnabled: false,
  autoBackupInterval: 'daily',
  maxAutoBackups: 10,
  birthdayNotifications: true,
  notificationTime: '09:00',
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      backups: [],

      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),

      addBackup: (backup) =>
        set((state) => ({
          backups: [backup, ...state.backups].slice(0, 10),
        })),

      deleteBackup: (id) =>
        set((state) => ({
          backups: state.backups.filter((b) => b.id !== id),
        })),

      clearBackups: () => set({ backups: [] }),

      exportData: () => {
        const state = get();
        return {
          version: 1,
          exportedAt: new Date().toISOString(),
          settings: state.settings,
          backups: state.backups,
        };
      },

      importData: (data: any) => {
        if (data.settings) {
          set({ settings: { ...defaultSettings, ...data.settings } });
        }
        if (data.backups) {
          set({ backups: data.backups });
        }
      },

      clearAllData: () => {
        set({
          settings: defaultSettings,
          backups: [],
        });
        // Clear localStorage for people store
        try {
          localStorage.removeItem('linksphere-people');
          localStorage.removeItem('linksphere-graph');
        } catch {}
      },
    }),
    {
      name: 'linksphere-settings',
      version: 2,
    }
  )
);
