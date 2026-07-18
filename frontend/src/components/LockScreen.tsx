import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { useSettingsStore } from '../stores/settingsStore';

export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const { settings } = useSettingsStore();
  const [pin, setPin] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const PIN_LENGTH = 4;

  // Focus hidden input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleDigitPress = (digit: string) => {
    if (pin.length >= PIN_LENGTH) return;
    setError('');
    const newPin = [...pin, digit];
    setPin(newPin);

    if (newPin.length === PIN_LENGTH) {
      const enteredPin = newPin.join('');
      if (settings.pinLock && enteredPin === settings.pinLock) {
        // Correct PIN
        setTimeout(() => onUnlock(), 200);
      } else {
        // Wrong PIN
        setShake(true);
        setError('Incorrect PIN');
        setTimeout(() => {
          setPin([]);
          setShake(false);
        }, 600);
      }
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
    setError('');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-neutral-950"
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl">
          <img src="/logo.png" alt="LinkSphere" className="w-full h-full object-cover" />
        </div>
      </motion.div>

      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-1"
      >
        LinkSphere
      </motion.h1>

      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-sm text-neutral-500 mb-8"
      >
        Enter PIN to unlock
      </motion.p>

      {/* PIN Dots */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-8"
      >
        <motion.div
          animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="flex gap-4"
        >
          {Array.from({ length: PIN_LENGTH }).map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full border-2 transition-all duration-150 ${
                pin[i]
                  ? 'bg-neutral-900 dark:bg-white border-neutral-900 dark:border-white scale-110'
                  : 'border-neutral-300 dark:border-neutral-600'
              }`}
            />
          ))}
        </motion.div>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-red-500 flex items-center gap-1.5"
          >
            <AlertCircle size={14} />
            {error}
          </motion.p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3 max-w-[260px]">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((digit, i) => {
            if (digit === '') {
              return <div key={i} />;
            }
            if (digit === '⌫') {
              return (
                <button
                  key={i}
                  onClick={handleDelete}
                  className="w-16 h-16 rounded-full flex items-center justify-center text-lg text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 active:scale-90 transition-all"
                  disabled={pin.length === 0}
                >
                  {digit}
                </button>
              );
            }
            return (
              <button
                key={i}
                onClick={() => handleDigitPress(digit)}
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-medium text-neutral-900 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 active:scale-90 transition-all"
              >
                {digit}
              </button>
            );
          })}
        </div>

        {/* Hidden input for keyboard support */}
        <input
          ref={inputRef}
          type="tel"
          maxLength={PIN_LENGTH}
          className="absolute opacity-0 pointer-events-none"
          onKeyDown={(e) => {
            if (e.key >= '0' && e.key <= '9') {
              handleDigitPress(e.key);
            } else if (e.key === 'Backspace') {
              handleDelete();
            }
          }}
          autoFocus
        />
      </motion.div>
    </motion.div>
  );
}
