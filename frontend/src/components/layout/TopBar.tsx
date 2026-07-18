import { Search, Menu, Bell, Settings as SettingsIcon, Plus } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';
import { usePeopleStore } from '../../stores/peopleStore';
import { useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Avatar } from '../ui/Avatar';
import type { Person } from '../../types';

export function TopBar() {
  const { toggleMenu, setAddPersonOpen, setCurrentPage } = useUIStore();
  const { searchPeople } = usePeopleStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Person[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    if (query.length > 0) {
      setResults(searchPeople(query));
    } else {
      setResults([]);
    }
  }, [query, searchPeople]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectPerson = (person: Person) => {
    setQuery('');
    setResults([]);
    navigate(`/profile/${person.id}`);
  };

  return (
    <header className="border-b border-neutral-100 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl fixed top-0 left-0 right-0 z-40 safe-area-top" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
      <div className="h-16 px-4 flex items-center justify-between gap-4">
        {/* Left: Menu + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMenu}
            className="p-2 rounded-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Menu size={20} />
          </button>
          <button
            onClick={() => {
              setCurrentPage('home');
              navigate('/');
            }}
            className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight"
          >
            LinkSphere
          </button>
        </div>

        {/* Center: Search */}
        <div ref={searchRef} className="relative flex-1 max-w-md">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search people, tags, relationships..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 transition-all"
            />
          </div>
          <AnimatePresence>
            {isSearchFocused && results.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute top-full mt-2 w-full bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-2xl overflow-hidden"
              >
                {results.slice(0, 8).map((person) => (
                  <button
                    key={person.id}
                    onClick={() => handleSelectPerson(person)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <Avatar src={person.profilePicture} name={person.name} size="sm" />
                    <div className="text-left">
                      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {person.name}
                      </p>
                      {person.nickname && (
                        <p className="text-xs text-neutral-500">{person.nickname}</p>
                      )}
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => {
              setAddPersonOpen(true);
              navigate('/add');
            }}
            className="p-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            title="Add person"
          >
            <Plus size={20} />
          </button>
          <button
            onClick={() => {
              setCurrentPage('birthdays');
              navigate('/birthdays');
            }}
            className="hidden sm:flex p-2 rounded-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors relative"
            title="Birthdays"
          >
            <Bell size={20} />
          </button>
          <button
            onClick={() => {
              setCurrentPage('settings');
              navigate('/settings');
            }}
            className="hidden sm:flex p-2 rounded-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            title="Settings"
          >
            <SettingsIcon size={20} />
          </button>
        </div>

      </div>
    </header>
  );
}
