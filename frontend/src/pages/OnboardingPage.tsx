import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePeopleStore } from '../stores/peopleStore';
import { useSettingsStore } from '../stores/settingsStore';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../components/ui/Avatar';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { generateUUID } from '../utils/uuid';
import { User, Camera, Sparkles, ArrowRight, Lock, Check } from 'lucide-react';
import type { Person } from '../types';

export function OnboardingPage({ onUnlock }: { onUnlock?: () => void }) {
  const navigate = useNavigate();
  const { addPerson, people } = usePeopleStore();
  const { updateSettings } = useSettingsStore();
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  // PIN setup state
  const [pinInput, setPinInput] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [pinStep, setPinStep] = useState<'enter' | 'confirm'>('enter');
  const [pinError, setPinError] = useState('');
  const [pinSkipped, setPinSkipped] = useState(false);

  // Wait for store hydration before deciding to redirect
  useEffect(() => {
    const unsubFinish = usePeopleStore.persist.onFinishHydration(() => {
      setIsHydrated(true);
    });
    
    if (usePeopleStore.persist.hasHydrated()) {
      setIsHydrated(true);
    }
    
    return () => {
      unsubFinish();
    };
  }, []);

  // If people already exist, redirect to home (only after hydration)
  useEffect(() => {
    if (isHydrated && people.length > 0) {
      navigate('/', { replace: true });
    }
  }, [isHydrated, people.length, navigate]);

  // Show loading while store is hydrating
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 mb-4 animate-pulse">
            <Sparkles size={28} />
          </div>
          <p className="text-neutral-500">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render onboarding form if we're about to redirect
  if (people.length > 0) {
    return null;
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfilePic(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateProfile = () => {
    if (!name.trim()) return;

    const newPerson: Person = {
      id: generateUUID(),
      name: name.trim(),
      nickname: nickname.trim() || undefined,
      profilePicture: profilePic || undefined,
      categories: [],
      tags: [],
      isFavorite: true,
      relationshipStrength: 5 as 1|2|3|4|5,
      relationshipType: 'Self',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addPerson(newPerson);
    navigate('/', { replace: true });
  };

  const handlePinDigit = (digit: string) => {
    setPinError('');
    if (pinStep === 'enter') {
      if (pinInput.length >= 4) return;
      const newPin = pinInput + digit;
      setPinInput(newPin);
      if (newPin.length === 4) {
        setPinStep('confirm');
      }
    } else {
      if (pinConfirm.length >= 4) return;
      const newConfirm = pinConfirm + digit;
      setPinConfirm(newConfirm);
      if (newConfirm.length === 4) {
        if (newConfirm === pinInput) {
          // PINs match - save it and mark as unlocked
          updateSettings({ pinLock: newConfirm });
          onUnlock?.();
          setStep(2); // Go to final step
        } else {
          setPinError('PINs do not match. Try again.');
          setTimeout(() => {
            setPinConfirm('');
            setPinStep('enter');
            setPinInput('');
          }, 800);
        }
      }
    }
  };

  const handlePinDelete = () => {
    if (pinStep === 'enter') {
      setPinInput(prev => prev.slice(0, -1));
    } else {
      setPinConfirm(prev => prev.slice(0, -1));
    }
    setPinError('');
  };

  const handleSkipPin = () => {
    setPinSkipped(true);
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 mb-4 overflow-hidden"
          >
            <img src="/logo.png" alt="LinkSphere" className="w-full h-full object-cover" />
          </motion.div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
            Welcome to LinkSphere
          </h1>
          <p className="text-neutral-500 mt-2">
            Your personal relationship manager
          </p>
        </div>

        {/* Card */}
        <motion.div
          layout
          className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-xl p-6 space-y-6"
        >
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    Create Your Profile
                  </h2>
                  <p className="text-sm text-neutral-500 mt-1">
                    Start by adding yourself as the central node in your network
                  </p>
                </div>

                {/* Profile Picture */}
                <div className="flex justify-center">
                  <div className="relative">
                    <Avatar
                      src={profilePic || undefined}
                      name={name || 'You'}
                      size="xl"
                      className="ring-4 ring-neutral-100 dark:ring-neutral-800"
                    />
                    <label className="absolute -bottom-1 -right-1 p-2 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 cursor-pointer hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors shadow-lg">
                      <Camera size={16} />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </label>
                  </div>
                </div>

                <Input
                  label="Your Name *"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  icon={<User size={16} />}
                  autoFocus
                />
                <Input
                  label="Nickname (optional)"
                  placeholder="What do people call you?"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                />

                <Button
                  onClick={() => setStep(1)}
                  disabled={!name.trim()}
                  className="w-full"
                  icon={<ArrowRight size={16} />}
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-800 mb-3">
                    <Lock size={24} className="text-neutral-600 dark:text-neutral-400" />
                  </div>
                  <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    Set a Security PIN
                  </h2>
                  <p className="text-sm text-neutral-500 mt-1">
                    Protect your network with a 4-digit code. You'll need this to open the app.
                  </p>
                </div>

                {/* PIN Dots */}
                <div className="flex justify-center gap-3 py-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-4 h-4 rounded-full border-2 transition-all duration-150 ${
                        (pinStep === 'enter' ? pinInput[i] : pinConfirm[i])
                          ? 'bg-neutral-900 dark:bg-white border-neutral-900 dark:border-white scale-110'
                          : 'border-neutral-300 dark:border-neutral-600'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs text-center text-neutral-400">
                  {pinStep === 'enter'
                    ? 'Enter a 4-digit PIN'
                    : 'Confirm your PIN'}
                </p>

                {pinError && (
                  <p className="text-sm text-red-500 text-center">{pinError}</p>
                )}

                {/* Keypad */}
                <div className="grid grid-cols-3 gap-3 max-w-[220px] mx-auto">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((digit, i) => {
                    if (digit === '') return <div key={i} />;
                    if (digit === '⌫') {
                      return (
                        <button
                          key={i}
                          onClick={handlePinDelete}
                          className="w-14 h-14 rounded-full flex items-center justify-center text-lg text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 active:scale-90 transition-all"
                          disabled={(pinStep === 'enter' ? pinInput : pinConfirm).length === 0}
                        >
                          {digit}
                        </button>
                      );
                    }
                    return (
                      <button
                        key={i}
                        onClick={() => handlePinDigit(digit)}
                        className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-medium text-neutral-900 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 active:scale-90 transition-all"
                      >
                        {digit}
                      </button>
                    );
                  })}
                </div>

                <div className="text-center">
                  <button
                    onClick={handleSkipPin}
                    className="text-sm text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
                  >
                    Skip - I'll set it up later
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 mb-4"
                  >
                    <Check size={32} />
                  </motion.div>
                  <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    You're All Set!
                  </h2>
                  <p className="text-sm text-neutral-500 mt-1">
                    {pinSkipped
                      ? 'Your profile is ready. You can set up a PIN lock later in Settings.'
                      : 'Your profile is ready and your network is protected with a PIN.'}
                  </p>
                </div>

                <div className="bg-neutral-50 dark:bg-neutral-800 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center text-sm font-medium">
                      1
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      Add people you know
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center text-sm font-medium">
                      2
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      Connect them with relationships
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center text-sm font-medium">
                      3
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      Never forget a birthday or connection
                    </p>
                  </div>
                </div>

                <Button
                  onClick={handleCreateProfile}
                  className="w-full"
                >
                  <Sparkles size={16} className="mr-2" />
                  Join the Network
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="text-center text-xs text-neutral-400 mt-6">
          Your data stays on your device. No sign-up required.
        </p>

        {/* Watermark */}
        <p className="text-center text-[10px] text-neutral-300 dark:text-neutral-600 mt-4 select-none">
          Made by Taha Faisal
        </p>
      </motion.div>
    </div>

  );
}
