import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePeopleStore } from '../stores/peopleStore';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Users,
  Plus,
  Trash2,
  Search,
} from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { RELATIONSHIP_TYPES, RELATIONSHIP_COLORS } from '../types';
import { generateUUID } from '../utils/uuid';

export function ConnectionsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    getPerson,
    getConnectedPeople,
    getRelationshipsForPerson,
    people,
    addRelationship,
    deleteRelationship,
  } = usePeopleStore();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('Friend');
  const [selectedStrength, setSelectedStrength] = useState<1|2|3|4|5>(3);

  const person = id ? getPerson(id) : undefined;
  const connectedPeople = id ? getConnectedPeople(id) : [];
  const relationships = id ? getRelationshipsForPerson(id) : [];

  // People not already connected to this person
  const unconnectedPeople = people.filter(
    (p) => p.id !== id && !connectedPeople.some((cp) => cp.id === p.id)
  );

  const filteredUnconnected = unconnectedPeople.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!person) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-neutral-500">Person not found</p>
      </div>
    );
  }

  const handleAddConnection = (connectedPersonId: string) => {
    if (!id) return;
    addRelationship({
      id: generateUUID(),
      personFromId: id,
      personToId: connectedPersonId,
      type: selectedType,
      strength: selectedStrength,
      isFavorite: false,
      labels: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setIsAddModalOpen(false);
    setSearchQuery('');
    setSelectedStrength(3);
  };

  const handleRemoveConnection = (relationshipId: string) => {
    if (window.confirm('Are you sure you want to remove this connection?')) {
      deleteRelationship(relationshipId);
    }
  };

  const getRelationshipForConnectedPerson = (connectedPersonId: string) => {
    return relationships.find(
      (r) => r.personFromId === connectedPersonId || r.personToId === connectedPersonId
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto px-4 py-6 space-y-6"
    >
      {/* Back button */}
      <button
        onClick={() => navigate(`/profile/${id}`)}
        className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to {person.name}
      </button>

      {/* Header */}
      <Card className="!p-4 sm:!p-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <Avatar src={person.profilePicture} name={person.name} size="lg" />
          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-100 truncate">
              Manage Connections
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 truncate">
              {person.name} · {connectedPeople.length} connections
            </p>
          </div>
          <Button
            variant="primary"
            icon={<Plus size={16} />}
            onClick={() => setIsAddModalOpen(true)}
            className="shrink-0"
          >
            <span className="hidden sm:inline">Add Connection</span>
          </Button>
        </div>
      </Card>

      {/* Connections List */}
      <Card>
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
          Connections ({connectedPeople.length})
        </h2>
        {connectedPeople.length === 0 ? (
          <div className="text-center py-8">
            <Users size={40} className="mx-auto text-neutral-300 dark:text-neutral-600 mb-3" />
            <p className="text-neutral-500 text-sm">No connections yet</p>
            <p className="text-neutral-400 text-xs mt-1">
              Click "Add Connection" to connect {person.name} with someone
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {connectedPeople.map((connected) => {
              const rel = getRelationshipForConnectedPerson(connected.id);
              return (
                <div
                  key={connected.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors group"
                >
                  <button
                    onClick={() => navigate(`/profile/${connected.id}`)}
                    className="flex items-center gap-3 flex-1 min-w-0 text-left"
                  >
                    <Avatar src={connected.profilePicture} name={connected.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                        {connected.name}
                      </p>
                      {rel && (
                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className="text-xs font-medium"
                            style={{ color: RELATIONSHIP_COLORS[rel.type] || '#6B7280' }}
                          >
                            {rel.type}
                          </span>
                          <span className="text-neutral-300 dark:text-neutral-600">·</span>
                          <span className="text-xs text-neutral-400">
                            Strength: {rel.strength}/5
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                  {rel && (
                    <button
                      onClick={() => handleRemoveConnection(rel.id)}
                      className="p-2 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 opacity-0 group-hover:opacity-100 transition-all"
                      title="Remove connection"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Add Connection Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setSearchQuery('');
        }}
        title="Add Connection"
        size="lg"
      >
        <div className="space-y-4">
          {/* Relationship type selector */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Relationship Type
            </label>
            <div className="flex flex-wrap gap-2">
              {RELATIONSHIP_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedType === type
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Relationship Strength */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Relationship Strength
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((strength) => (
                <button
                  key={strength}
                  onClick={() => setSelectedStrength(strength as 1|2|3|4|5)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedStrength === strength
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700'
                  }`}
                >
                  {strength}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <Input
            icon={<Search size={16} />}
            placeholder="Search people to connect..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* People list */}
          <div className="max-h-64 overflow-y-auto space-y-1 -mx-2">
            {filteredUnconnected.length === 0 ? (
              <p className="text-center text-sm text-neutral-400 py-8">
                {searchQuery
                  ? 'No people found matching your search'
                  : 'All people are already connected'}
              </p>
            ) : (
              filteredUnconnected.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleAddConnection(p.id)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left"
                >
                  <Avatar src={p.profilePicture} name={p.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                      {p.name}
                    </p>
                    <p className="text-xs text-neutral-400 truncate">
                      {p.categories?.join(', ') || 'No categories'}
                    </p>
                  </div>
                  <Plus size={16} className="text-neutral-400 shrink-0" />
                </button>
              ))
            )}
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}
