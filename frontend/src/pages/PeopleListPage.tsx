import { motion } from 'framer-motion';
import { usePeopleStore } from '../stores/peopleStore';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../components/ui/Avatar';
import { Star, Search, ArrowUpDown } from 'lucide-react';
import { useState, useMemo } from 'react';

export function PeopleListPage() {
  const { people, toggleFavorite } = usePeopleStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'recent'>('name');

  const filteredPeople = useMemo(() => {
    let result = people;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nickname?.toLowerCase().includes(q) ||
          p.email?.toLowerCase().includes(q) ||
          p.phone?.toLowerCase().includes(q)
      );
    }
    return result.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [people, searchQuery, sortBy]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-2xl mx-auto px-4 py-6 overflow-y-auto h-full"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          People
        </h1>
        <p className="text-neutral-500 mt-1">{people.length} contacts</p>
      </div>

      {/* Search & Sort */}
      <div className="flex items-center gap-2 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search people..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 transition-all"
          />
        </div>
        <button
          onClick={() => setSortBy(sortBy === 'name' ? 'recent' : 'name')}
          className="p-2 rounded-xl text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          title={`Sort by ${sortBy === 'name' ? 'recent' : 'name'}`}
        >
          <ArrowUpDown size={18} />
        </button>
      </div>

      {/* People List */}
      <div className="space-y-2">
        {filteredPeople.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-neutral-400">
              {searchQuery ? 'No people found matching your search' : 'No contacts yet'}
            </p>
          </div>
        ) : (
          filteredPeople.map((person) => (
            <motion.div
              key={person.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-3 rounded-2xl hover:bg-neutral-50 dark:hover:bg-neutral-800/50 cursor-pointer transition-colors group"
              onClick={() => navigate(`/profile/${person.id}`)}
            >
              <Avatar
                src={person.profilePicture}
                name={person.name}
                size="md"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                  {person.name}
                </p>
                <p className="text-xs text-neutral-500 truncate">
                  {person.nickname && `${person.nickname} · `}
                  {person.relationshipType && `${person.relationshipType} · `}
                  {person.categories?.slice(0, 2).join(', ')}
                </p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(person.id);
                }}
                className={`p-1.5 rounded-lg transition-colors ${
                  person.isFavorite
                    ? 'text-amber-400'
                    : 'text-neutral-300 dark:text-neutral-600 opacity-0 group-hover:opacity-100'
                }`}
              >
                <Star size={16} className={person.isFavorite ? 'fill-amber-400' : ''} />
              </button>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
