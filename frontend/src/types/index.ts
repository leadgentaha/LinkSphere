// ============================================================
// LinkSphere - Core Type Definitions
// ============================================================

export interface Person {
  id: string; // UUID
  name: string;
  nickname?: string;
  gender?: 'male' | 'female' | 'other';
  birthday?: string; // ISO date string
  profilePicture?: string; // path to WebP file
  phone?: string;
  address?: string;
  city?: string;
  email?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  x?: string;
  tiktok?: string;
  snapchat?: string;
  telegram?: string;
  discord?: string;
  github?: string;
  whatsapp?: string;
  customLinks?: CustomLink[];
  categories?: string[];
  tags?: string[];
  isFavorite: boolean;
  relationshipStrength: 1 | 2 | 3 | 4 | 5;
  relationshipType: string;
  customFields?: CustomField[];
  notes?: Note[];
  createdAt: string;
  updatedAt: string;
}

export interface CustomLink {
  label: string;
  url: string;
}

export interface CustomField {
  key: string;
  value: string;
}

export interface Note {
  id: string;
  content: string; // Markdown
  createdAt: string;
  updatedAt: string;
}

export interface Relationship {
  id: string;
  personFromId: string;
  personToId: string;
  type: string;
  strength: 1 | 2 | 3 | 4 | 5;
  dateConnected?: string;
  privateNotes?: string;
  isFavorite: boolean;
  labels: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  color?: string;
  icon?: string;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface TimelineEvent {
  id: string;
  personId: string;
  type: TimelineEventType;
  description: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export type TimelineEventType =
  | 'met'
  | 'birthday_updated'
  | 'relationship_created'
  | 'relationship_removed'
  | 'photo_changed'
  | 'notes_added'
  | 'notes_updated'
  | 'connection_added'
  | 'connection_removed'
  | 'profile_updated'
  | 'favorite_toggled';

export interface Attachment {
  id: string;
  personId: string;
  type: 'image' | 'document' | 'voice_note';
  filename: string;
  path: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

export interface Backup {
  id: string;
  name: string;
  filename: string;
  size: number;
  createdAt: string;
  type: 'manual' | 'automatic';
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  pinLock?: string; // hashed PIN
  biometricEnabled: boolean;
  imageQuality: number;
  autoBackupEnabled: boolean;
  autoBackupInterval: 'daily' | 'weekly' | 'monthly';
  maxAutoBackups: number;
  birthdayNotifications: boolean;
  notificationTime: string; // HH:mm format
}

export interface GraphPosition {
  personId: string;
  x: number;
  y: number;
}

export interface SearchResult {
  person: Person;
  matchType: 'name' | 'phone' | 'category' | 'tag' | 'relationship' | 'social';
  matchText: string;
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'family', name: 'Family', color: '#EF4444' },
  { id: 'friends', name: 'Friends', color: '#F59E0B' },
  { id: 'business', name: 'Business', color: '#3B82F6' },
  { id: 'clients', name: 'Clients', color: '#10B981' },
  { id: 'employees', name: 'Employees', color: '#6366F1' },
  { id: 'community', name: 'Community', color: '#8B5CF6' },
  { id: 'sports', name: 'Sports', color: '#EC4899' },
  { id: 'gaming', name: 'Gaming', color: '#14B8A6' },
  { id: 'school', name: 'School', color: '#F97316' },
  { id: 'college', name: 'College', color: '#06B6D4' },
  { id: 'organizations', name: 'Organizations', color: '#84CC16' },
  { id: 'online', name: 'Online', color: '#A855F7' },
  { id: 'custom', name: 'Custom', color: '#6B7280' },
];

export const RELATIONSHIP_TYPES = [
  'Custom',
  'Friend',
  'Best Friend',
  'Family',
  'Relative',
  'Brother',
  'Sister',
  'Father',
  'Mother',
  'Uncle',
  'Aunt',
  'Grandparent',
  'Neighbor',
  'School Friend',
  'College Friend',
  'Teacher',
  'Student',
  'Employee',
  'Employer',
  'Client',
  'Business Partner',
  'Investor',
  'Mentor',
  'Mentee',
  'Sports',
  'Community',
  'Online Friend',
  'Organization',
  'Other',
] as const;

export const RELATIONSHIP_COLORS: Record<string, string> = {
  'Custom': '#6B7280',
  'Friend': '#F59E0B',
  'Best Friend': '#F97316',
  'Family': '#EF4444',
  'Relative': '#DC2626',
  'Brother': '#B91C1C',
  'Sister': '#E11D48',
  'Father': '#1D4ED8',
  'Mother': '#DB2777',
  'Uncle': '#7C3AED',
  'Aunt': '#C026D3',
  'Grandparent': '#9333EA',
  'Neighbor': '#059669',
  'School Friend': '#0D9488',
  'College Friend': '#0891B2',
  'Teacher': '#2563EB',
  'Student': '#7C3AED',
  'Employee': '#6366F1',
  'Employer': '#4F46E5',
  'Client': '#10B981',
  'Business Partner': '#059669',
  'Investor': '#D97706',
  'Mentor': '#8B5CF6',
  'Mentee': '#A855F7',
  'Sports': '#EC4899',
  'Community': '#14B8A6',
  'Online Friend': '#06B6D4',
  'Organization': '#84CC16',
  'Other': '#6B7280',
};
