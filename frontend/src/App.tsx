import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { TopBar } from './components/layout/TopBar';
import { Sidebar } from './components/layout/Sidebar';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { AddPersonPage } from './pages/AddPersonPage';
import { BirthdaysPage } from './pages/BirthdaysPage';
import { SettingsPage } from './pages/SettingsPage';
import { PeopleListPage } from './pages/PeopleListPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ConnectionsPage } from './pages/ConnectionsPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { useSettingsStore } from './stores/settingsStore';
import { usePeopleStore } from './stores/peopleStore';
import { useBirthdayNotifications } from './hooks/useBirthdayNotifications';
import { AnimatePresence } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { LockScreen } from './components/LockScreen';

function AppContent() {
  const { settings } = useSettingsStore();
  const { people } = usePeopleStore();
  const [isReady, setIsReady] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const navigate = useNavigate();

  // Initialize birthday notifications
  useBirthdayNotifications();

  // Handle deep links from Android widget
  useEffect(() => {
    const setup = async () => {
      await CapacitorApp.addListener('appUrlOpen', (data: { url: string }) => {
        const url = data.url;
        if (url && url.startsWith('linksphere://')) {
          const path = url.replace('linksphere://', '/');
          navigate(path);
        }
      });
    };
    setup();
  }, [navigate]);

  // Theme effect
  useEffect(() => {
    const root = document.documentElement;
    
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  // Simulate loading delay for smooth startup
  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Show loading screen while initializing
  if (!isReady) {
    return <LoadingScreen />;
  }

  // Show lock screen if PIN is enabled
  if (settings.pinLock && !isUnlocked) {
    return <LockScreen onUnlock={() => setIsUnlocked(true)} />;
  }

  // Show onboarding if no people exist yet
  if (people.length === 0) {
    return <OnboardingPage onUnlock={() => setIsUnlocked(true)} />;
  }

  return (
    <div className="h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-200 overflow-hidden">
      <TopBar />
      <Sidebar />
      <main className="h-full pt-16 overflow-y-auto overflow-x-hidden safe-area-bottom">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/people" element={<PeopleListPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/profile/:id" element={<ProfilePage />} />
            <Route path="/add" element={<AddPersonPage />} />
            <Route path="/edit/:id" element={<AddPersonPage />} />
            <Route path="/birthdays" element={<BirthdaysPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/connections/:id" element={<ConnectionsPage />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );

}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
