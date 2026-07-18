import { motion } from 'framer-motion';
import { useState } from 'react';
import { useSettingsStore } from '../stores/settingsStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Moon, Sun, Bell, BellOff, Download, Upload, Trash2, Lock, Shield, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { exportBackup, importBackup } from '../utils/backup';

export function SettingsPage() {
  const { settings, updateSettings, clearAllData } = useSettingsStore();
  const theme = settings.theme;
  const setTheme = (t: 'light' | 'dark' | 'system') => updateSettings({ theme: t });

  // PIN setup state
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [pinStep, setPinStep] = useState<'enter' | 'confirm'>('enter');
  const [pinInput, setPinInput] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [pinError, setPinError] = useState('');
  const [showChangePin, setShowChangePin] = useState(false);

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('Notifications are not supported in this browser.');
      return;
    }
    if (Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  };

  const toggleBirthdayNotifications = async () => {
    const newValue = !settings.birthdayNotifications;
    updateSettings({ birthdayNotifications: newValue });
    if (newValue) {
      await requestNotificationPermission();
    }
  };


  // Export/Import state
  const [backupStatus, setBackupStatus] = useState<'idle' | 'exporting' | 'importing' | 'success' | 'error'>('idle');
  const [backupMessage, setBackupMessage] = useState('');

  const handleExport = async () => {
    setBackupStatus('exporting');
    setBackupMessage('Starting export...');
    try {
      await exportBackup((msg) => {
        setBackupMessage(msg);
      });
      setBackupStatus('success');
      setBackupMessage('Backup exported successfully!');
      setTimeout(() => {
        setBackupStatus('idle');
        setBackupMessage('');
      }, 3000);
    } catch (err) {
      console.error('Export failed:', err);
      setBackupStatus('error');
      setBackupMessage('Export failed. Please try again.');
      setTimeout(() => {
        setBackupStatus('idle');
        setBackupMessage('');
      }, 4000);
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.zip';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      setBackupStatus('importing');
      setBackupMessage('Starting import...');
      try {
        await importBackup(file, (msg) => {
          setBackupMessage(msg);
        });
        setBackupStatus('success');
        setBackupMessage('Data imported successfully!');
        setTimeout(() => {
          setBackupStatus('idle');
          setBackupMessage('');
        }, 3000);
      } catch (err) {
        console.error('Import failed:', err);
        setBackupStatus('error');
        setBackupMessage(err instanceof Error ? err.message : 'Import failed. Please try again.');
        setTimeout(() => {
          setBackupStatus('idle');
          setBackupMessage('');
        }, 4000);
      }
    };
    input.click();
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete ALL data? This cannot be undone.')) {
      if (window.confirm('Really? All your people, relationships, and settings will be lost.')) {
        clearAllData();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto px-4 py-6 space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          Settings
        </h1>
        <p className="text-neutral-500 mt-1">Customize your experience</p>
      </div>

      {/* Theme */}
      <Card>
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
          Appearance
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setTheme('light')}
            className={`
              flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all
              ${theme === 'light'
                ? 'border-neutral-900 dark:border-white bg-neutral-50 dark:bg-neutral-800'
                : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300'
              }
            `}
          >
            <Sun size={24} className="text-amber-500" />
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Light</span>
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`
              flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all
              ${theme === 'dark'
                ? 'border-neutral-900 dark:border-white bg-neutral-50 dark:bg-neutral-800'
                : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300'
              }
            `}
          >
            <Moon size={24} className="text-blue-500" />
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Dark</span>
          </button>
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
          Notifications
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                Birthday Reminders
              </p>
              <p className="text-xs text-neutral-500 mt-0.5">
                Get notified between 1 PM - 7 PM when someone's birthday is tomorrow
              </p>
            </div>
            <button
              onClick={toggleBirthdayNotifications}
              className={`
                relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200
                ${settings.birthdayNotifications
                  ? 'bg-neutral-900 dark:bg-white'
                  : 'bg-neutral-200 dark:bg-neutral-700'
                }
              `}
            >
              <span
                className={`
                  inline-block h-5 w-5 transform rounded-full bg-white dark:bg-neutral-900 shadow-sm transition-transform duration-200
                  ${settings.birthdayNotifications ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            {settings.birthdayNotifications ? (
              <>
                <Bell size={14} />
                <span>Birthday notifications are enabled</span>
              </>
            ) : (
              <>
                <BellOff size={14} />
                <span>Birthday notifications are disabled</span>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Security */}
      <Card>
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Shield size={14} />
          Security
        </h2>
        <div className="space-y-4">
          {/* PIN Lock */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0">
                <Lock size={18} className="text-neutral-600 dark:text-neutral-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  PIN Lock
                </p>
                <p className="text-xs text-neutral-500">
                  {settings.pinLock ? 'PIN is set' : 'Set a PIN to lock the app'}
                </p>
              </div>
            </div>
            <Button
              variant={settings.pinLock ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => {
                setShowChangePin(!!settings.pinLock);
                setPinStep('enter');
                setPinInput('');
                setPinConfirm('');
                setPinError('');
                setIsPinModalOpen(true);
              }}
            >
              {settings.pinLock ? 'Change' : 'Set PIN'}
            </Button>
          </div>

          {!settings.pinLock && (
            <p className="text-xs text-neutral-400 flex items-center gap-1.5">
              <Shield size={12} />
              No app lock is configured. Anyone with access to your device can open LinkSphere.
            </p>
          )}
        </div>
      </Card>

      {/* PIN Setup Modal */}
      <Modal
        isOpen={isPinModalOpen}
        onClose={() => {
          setIsPinModalOpen(false);
          setPinInput('');
          setPinConfirm('');
          setPinError('');
        }}
        title={showChangePin ? 'Change PIN' : 'Set PIN'}
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-neutral-500">
            {pinStep === 'enter'
              ? showChangePin
                ? 'Enter your current PIN to change it.'
                : 'Enter a 4-digit PIN to lock the app.'
              : 'Confirm your new PIN.'}
          </p>

          {/* PIN Input */}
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

          {/* Keypad */}
          <div className="grid grid-cols-3 gap-3 max-w-[220px] mx-auto">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((digit, i) => {
              if (digit === '') return <div key={i} />;
              if (digit === '⌫') {
                return (
                  <button
                    key={i}
                    onClick={() => {
                      if (pinStep === 'enter') {
                        setPinInput(prev => prev.slice(0, -1));
                      } else {
                        setPinConfirm(prev => prev.slice(0, -1));
                      }
                      setPinError('');
                    }}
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
                  onClick={() => {
                    setPinError('');
                    if (pinStep === 'enter') {
                      if (pinInput.length >= 4) return;
                      const newPin = pinInput + digit;
                      setPinInput(newPin);
                      if (newPin.length === 4) {
                        if (showChangePin) {
                          // Verify current PIN first
                          if (newPin === settings.pinLock) {
                            setPinStep('confirm');
                            setPinInput('');
                          } else {
                            setPinError('Current PIN is incorrect');
                            setTimeout(() => setPinInput(''), 500);
                          }
                        } else {
                          setPinStep('confirm');
                        }
                      }
                    } else {
                      if (pinConfirm.length >= 4) return;
                      const newConfirm = pinConfirm + digit;
                      setPinConfirm(newConfirm);
                      if (newConfirm.length === 4) {
                        if (newConfirm === pinInput) {
                          // PINs match - save it
                          updateSettings({ pinLock: newConfirm });
                          setIsPinModalOpen(false);
                          setPinInput('');
                          setPinConfirm('');
                          setPinStep('enter');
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
                  }}
                  className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-medium text-neutral-900 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 active:scale-90 transition-all"
                >
                  {digit}
                </button>
              );
            })}
          </div>

          {pinError && (
            <p className="text-sm text-red-500 text-center">{pinError}</p>
          )}

          {/* Remove PIN option */}
          {showChangePin && (
            <div className="text-center pt-2">
              <button
                onClick={() => {
                  updateSettings({ pinLock: undefined });
                  setIsPinModalOpen(false);
                  setPinInput('');
                  setPinConfirm('');
                  setPinStep('enter');
                }}
                className="text-sm text-red-500 hover:text-red-600 transition-colors"
              >
                Remove PIN
              </button>
            </div>
          )}
        </div>
      </Modal>

      {/* Data Management */}
      <Card>
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
          Data Management
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="secondary"
            icon={backupStatus === 'exporting' ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            onClick={handleExport}
            className="flex-1"
            disabled={backupStatus === 'exporting' || backupStatus === 'importing'}
          >
            {backupStatus === 'exporting' ? 'Exporting...' : 'Export Data'}
          </Button>
          <Button
            variant="secondary"
            icon={backupStatus === 'importing' ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
            onClick={handleImport}
            className="flex-1"
            disabled={backupStatus === 'exporting' || backupStatus === 'importing'}
          >
            {backupStatus === 'importing' ? 'Importing...' : 'Import Data'}
          </Button>
          <Button
            variant="danger"
            icon={<Trash2 size={16} />}
            onClick={handleClearAll}
            className="flex-1"
            disabled={backupStatus === 'exporting' || backupStatus === 'importing'}
          >
            Clear All
          </Button>
        </div>

        {/* Status indicator */}
        {backupStatus !== 'idle' && (
          <div className={`
            flex items-center gap-2 px-4 py-3 rounded-xl text-sm mt-3
            ${backupStatus === 'exporting' || backupStatus === 'importing'
              ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
              : backupStatus === 'success'
              ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
              : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
            }
          `}>
            {backupStatus === 'exporting' || backupStatus === 'importing' ? (
              <Loader2 size={16} className="animate-spin shrink-0" />
            ) : backupStatus === 'success' ? (
              <CheckCircle size={16} className="shrink-0" />
            ) : (
              <XCircle size={16} className="shrink-0" />
            )}
            <span>{backupMessage}</span>
          </div>
        )}
      </Card>

      {/* About */}
      <Card>
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
          About
        </h2>
        <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
          <p>LinkSphere v1.0.0</p>
          <p>A personal relationship manager for the modern age.</p>
        </div>
      </Card>
    </motion.div>
  );
}
