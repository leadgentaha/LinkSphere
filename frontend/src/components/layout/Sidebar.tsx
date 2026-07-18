import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '../../stores/uiStore';
import { useNavigate } from 'react-router-dom';
import { X, Home, Users, Cake, Settings, Star } from 'lucide-react';

export function Sidebar() {
  const { isMenuOpen, toggleMenu, setCurrentPage } = useUIStore();
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Home', icon: Home, path: '/', page: 'home' },
    { label: 'People', icon: Users, path: '/people', page: 'people' },
    { label: 'Birthdays', icon: Cake, path: '/birthdays', page: 'birthdays' },
    { label: 'Favorites', icon: Star, path: '/favorites', page: 'favorites' },
    { label: 'Settings', icon: Settings, path: '/settings', page: 'settings' },
  ];

  const handleNavigate = (path: string, page: string) => {
    setCurrentPage(page);
    toggleMenu();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleMenu}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white dark:bg-neutral-950 border-r border-neutral-200 dark:border-neutral-800 z-50 shadow-2xl"

          >
            <div className="flex items-center justify-between p-4 border-b border-neutral-100 dark:border-neutral-800">
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                LinkSphere
              </h2>
              <button
                onClick={toggleMenu}
                className="p-2 rounded-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="p-3 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavigate(item.path, item.page)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100 transition-all"
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-neutral-100 dark:border-neutral-800">
              <p className="text-xs text-neutral-400 text-center">
                LinkSphere v1.0.0
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
