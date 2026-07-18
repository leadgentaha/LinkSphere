import { useParams, useNavigate } from 'react-router-dom';
import { usePeopleStore } from '../stores/peopleStore';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Phone,
  Mail,
  MapPin,
  Globe,
  Calendar,
  Link as LinkIcon,
  Edit3,
  Trash2,
  Users,
} from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { formatBirthday, getAge } from '../utils/birthday';
import { RELATIONSHIP_COLORS } from '../types';

export function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPerson, getConnectedPeople, getRelationshipsForPerson, toggleFavorite, deletePerson } = usePeopleStore();

  const person = id ? getPerson(id) : undefined;
  const connectedPeople = id ? getConnectedPeople(id) : [];
  const relationships = id ? getRelationshipsForPerson(id) : [];

  if (!person) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-neutral-500">Person not found</p>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${person.name}?`)) {
      deletePerson(person.id);
      navigate('/');
    }
  };

  const socialLinks = [
    { label: 'Facebook', value: person.facebook, icon: 'fb' },
    { label: 'Instagram', value: person.instagram, icon: 'ig' },
    { label: 'LinkedIn', value: person.linkedin, icon: 'li' },
    { label: 'X (Twitter)', value: person.x, icon: 'x' },
    { label: 'TikTok', value: person.tiktok, icon: 'tt' },
    { label: 'Snapchat', value: person.snapchat, icon: 'sc' },
    { label: 'Telegram', value: person.telegram, icon: 'tg' },
    { label: 'Discord', value: person.discord, icon: 'dc' },
    { label: 'GitHub', value: person.github, icon: 'gh' },
    { label: 'WhatsApp', value: person.whatsapp, icon: 'wa' },
  ].filter((s) => s.value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto px-4 py-6 space-y-6"
    >
      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to network
      </button>

      {/* Header Card */}
      <Card className="!p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <Avatar src={person.profilePicture} name={person.name} size="xl" className="shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {person.name}
              </h1>
              <button
                onClick={() => toggleFavorite(person.id)}
                className="p-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors shrink-0"
              >
                <Star
                  size={20}
                  className={person.isFavorite ? 'text-amber-400 fill-amber-400' : 'text-neutral-300'}
                />
              </button>
            </div>
            {person.nickname && (
              <p className="text-neutral-500 mt-0.5">"{person.nickname}"</p>
            )}
            <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
              {person.categories?.map((cat) => (
                <Badge key={cat} variant="info" size="sm">
                  {cat}
                </Badge>
              ))}
              {person.tags?.map((tag) => (
                <Badge key={tag} variant="default" size="sm">
                  #{tag}
                </Badge>
              ))}
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-4 mt-4 text-sm text-neutral-500">
              <span className="flex items-center gap-1.5">
                <Users size={14} />
                {connectedPeople.length} connections
              </span>
              {person.relationshipType && (
                <span
                  className="flex items-center gap-1.5 font-medium"
                  style={{ color: RELATIONSHIP_COLORS[person.relationshipType] || '#6B7280' }}
                >
                  {person.relationshipType}
                </span>
              )}
              {person.relationshipStrength && (
                <span className="flex items-center gap-1.5">
                  <Star size={14} />
                  Strength: {person.relationshipStrength}/5
                </span>
              )}
            </div>

          </div>
        </div>
      </Card>


      {/* Contact Information */}
      <Card>
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
          Contact
        </h2>
        <div className="space-y-3">
          {person.phone && (
            <div className="flex items-center gap-3 text-sm">
              <Phone size={16} className="text-neutral-400" />
              <span className="text-neutral-700 dark:text-neutral-300">{person.phone}</span>
            </div>
          )}
          {person.email && (
            <div className="flex items-center gap-3 text-sm">
              <Mail size={16} className="text-neutral-400" />
              <span className="text-neutral-700 dark:text-neutral-300">{person.email}</span>
            </div>
          )}
          {person.address && (
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={16} className="text-neutral-400" />
              <span className="text-neutral-700 dark:text-neutral-300">{person.address}</span>
            </div>
          )}
          {person.city && (
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={16} className="text-neutral-400" />
              <span className="text-neutral-700 dark:text-neutral-300">{person.city}</span>
            </div>
          )}
          {person.website && (
            <div className="flex items-center gap-3 text-sm">
              <Globe size={16} className="text-neutral-400" />
              <a href={person.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                {person.website}
              </a>
            </div>
          )}
          {person.birthday && (
            <div className="flex items-center gap-3 text-sm">
              <Calendar size={16} className="text-neutral-400" />
              <span className="text-neutral-700 dark:text-neutral-300">
                {formatBirthday(person.birthday)} · {getAge(person.birthday)} years old
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* Social Links */}
      {socialLinks.length > 0 && (
        <Card>
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
            Social
          </h2>
          <div className="space-y-3">
            {socialLinks.map((social) => (
              <div key={social.label} className="flex items-center gap-3 text-sm">
                <LinkIcon size={16} className="text-neutral-400" />
                <span className="text-neutral-500 min-w-[80px]">{social.label}</span>
                <span className="text-neutral-700 dark:text-neutral-300">{social.value}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Connected People */}
      {connectedPeople.length > 0 && (
        <Card>
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
            Connected People ({connectedPeople.length})
          </h2>
          <div className="space-y-2">
            {connectedPeople.map((connected) => {
              const rel = relationships.find(
                (r) => r.personFromId === connected.id || r.personToId === connected.id
              );
              return (
                <button
                  key={connected.id}
                  onClick={() => navigate(`/profile/${connected.id}`)}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                >
                  <Avatar src={connected.profilePicture} name={connected.name} size="sm" />
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {connected.name}
                    </p>
                    {rel && (
                      <div>
                        <p
                          className="text-xs"
                          style={{ color: RELATIONSHIP_COLORS[rel.type] || '#6B7280' }}
                        >
                          {rel.type}
                        </p>
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          Strength: {rel.strength}/5
                        </p>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>
      )}

      {/* Notes */}
      {person.notes && person.notes.length > 0 && (
        <Card>
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
            Notes
          </h2>
          <div className="space-y-3">
            {person.notes.map((note) => (
              <div key={note.id} className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800">
                <p className="text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">
                  {note.content}
                </p>
                <p className="text-xs text-neutral-400 mt-2">
                  {new Date(note.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Custom Fields */}
      {person.customFields && person.customFields.length > 0 && (
        <Card>
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider mb-4">
            Custom Fields
          </h2>
          <div className="space-y-2">
            {person.customFields.map((field, index) => (
              <div key={index} className="flex items-center gap-3 text-sm">
                <span className="text-neutral-500 min-w-[100px]">{field.key}</span>
                <span className="text-neutral-700 dark:text-neutral-300">{field.value}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button
          variant="secondary"
          icon={<Edit3 size={16} />}
          onClick={() => navigate(`/edit/${person.id}`)}
          className="flex-1 sm:flex-none"
        >
          Edit Profile
        </Button>
        <Button
          variant="secondary"
          icon={<Users size={16} />}
          onClick={() => navigate(`/connections/${person.id}`)}
          className="flex-1 sm:flex-none"
        >
          Manage Connections
        </Button>
        <Button
          variant="danger"
          icon={<Trash2 size={16} />}
          onClick={handleDelete}
          className="flex-1 sm:flex-none"
        >
          Delete
        </Button>
      </div>

    </motion.div>
  );
}
