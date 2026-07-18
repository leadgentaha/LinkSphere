import { motion } from 'framer-motion';
import { usePeopleStore } from '../stores/peopleStore';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../components/ui/Avatar';
import { Star, Heart } from 'lucide-react';

export function FavoritesPage() {
  const { people, toggleFavorite } = usePeopleStore();
  const navigate = useNavigate();

  const favorites = people.filter((p) => p.isFavorite);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-2xl mx-auto px-4 py-6 overflow-y-auto h-full"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <Star className="text-amber-400 fill-amber-400" size={24} />
          Favorites
        </h1>
        <p className="text-neutral-500 mt-1">{favorites.length} favorite contacts</p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-16">
          <Heart size={48} className="mx-auto text-neutral-300 dark:text-neutral-600 mb-4" />
          <p className="text-neutral-500 text-lg font-medium">No favorites yet</p>
          <p className="text-neutral-400 text-sm mt-1">
            Star your important contacts to see them here
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {favorites.map((person) => (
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
                className="p-1.5 rounded-lg text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
              >
                <Star size={16} className="fill-amber-400" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
