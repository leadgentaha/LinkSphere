import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Person, Relationship, Note, TimelineEvent, Attachment } from '../types';

interface PeopleState {
  people: Person[];
  relationships: Relationship[];
  timeline: TimelineEvent[];
  attachments: Attachment[];
  
  // Person CRUD
  addPerson: (person: Person) => void;
  updatePerson: (id: string, updates: Partial<Person>) => void;
  deletePerson: (id: string) => void;
  getPerson: (id: string) => Person | undefined;
  
  // Relationship CRUD
  addRelationship: (relationship: Relationship) => void;
  updateRelationship: (id: string, updates: Partial<Relationship>) => void;
  deleteRelationship: (id: string) => void;
  getRelationshipsForPerson: (personId: string) => Relationship[];
  getConnectedPeople: (personId: string) => Person[];
  
  // Notes
  addNote: (personId: string, note: Note) => void;
  updateNote: (personId: string, noteId: string, content: string) => void;
  deleteNote: (personId: string, noteId: string) => void;
  
  // Timeline
  addTimelineEvent: (event: TimelineEvent) => void;
  getTimelineForPerson: (personId: string) => TimelineEvent[];
  
  // Attachments
  addAttachment: (attachment: Attachment) => void;
  deleteAttachment: (id: string) => void;
  getAttachmentsForPerson: (personId: string) => Attachment[];
  
  // Search
  searchPeople: (query: string) => Person[];
  
  // Favorites
  getFavorites: () => Person[];
  toggleFavorite: (personId: string) => void;
}

export const usePeopleStore = create<PeopleState>()(
  persist(
    (set, get) => ({
      people: [],
      relationships: [],
      timeline: [],
      attachments: [],

      addPerson: (person) =>
        set((state) => ({ people: [...state.people, person] })),

      updatePerson: (id, updates) =>
        set((state) => ({
          people: state.people.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        })),

      deletePerson: (id) =>
        set((state) => ({
          people: state.people.filter((p) => p.id !== id),
          relationships: state.relationships.filter(
            (r) => r.personFromId !== id && r.personToId !== id
          ),
        })),

      getPerson: (id) => get().people.find((p) => p.id === id),

      addRelationship: (relationship) =>
        set((state) => ({
          relationships: [...state.relationships, relationship],
        })),

      updateRelationship: (id, updates) =>
        set((state) => ({
          relationships: state.relationships.map((r) =>
            r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
          ),
        })),

      deleteRelationship: (id) =>
        set((state) => ({
          relationships: state.relationships.filter((r) => r.id !== id),
        })),

      getRelationshipsForPerson: (personId) =>
        get().relationships.filter(
          (r) => r.personFromId === personId || r.personToId === personId
        ),

      getConnectedPeople: (personId) => {
        const rels = get().relationships.filter(
          (r) => r.personFromId === personId || r.personToId === personId
        );
        const connectedIds = new Set<string>();
        rels.forEach((r) => {
          if (r.personFromId === personId) connectedIds.add(r.personToId);
          if (r.personToId === personId) connectedIds.add(r.personFromId);
        });
        return get().people.filter((p) => connectedIds.has(p.id));
      },

      addNote: (personId, note) =>
        set((state) => ({
          people: state.people.map((p) =>
            p.id === personId
              ? { ...p, notes: [...(p.notes || []), note], updatedAt: new Date().toISOString() }
              : p
          ),
        })),

      updateNote: (personId, noteId, content) =>
        set((state) => ({
          people: state.people.map((p) =>
            p.id === personId
              ? {
                  ...p,
                  notes: (p.notes || []).map((n) =>
                    n.id === noteId ? { ...n, content, updatedAt: new Date().toISOString() } : n
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        })),

      deleteNote: (personId, noteId) =>
        set((state) => ({
          people: state.people.map((p) =>
            p.id === personId
              ? {
                  ...p,
                  notes: (p.notes || []).filter((n) => n.id !== noteId),
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        })),

      addTimelineEvent: (event) =>
        set((state) => ({
          timeline: [event, ...state.timeline],
        })),

      getTimelineForPerson: (personId) =>
        get().timeline.filter((e) => e.personId === personId),

      addAttachment: (attachment) =>
        set((state) => ({
          attachments: [...state.attachments, attachment],
        })),

      deleteAttachment: (id) =>
        set((state) => ({
          attachments: state.attachments.filter((a) => a.id !== id),
        })),

      getAttachmentsForPerson: (personId) =>
        get().attachments.filter((a) => a.personId === personId),

      searchPeople: (query) => {
        const q = query.toLowerCase();
        return get().people.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.phone?.toLowerCase().includes(q) ||
            p.email?.toLowerCase().includes(q) ||
            p.categories?.some((c) => c.toLowerCase().includes(q)) ||
            p.tags?.some((t) => t.toLowerCase().includes(q)) ||
            p.nickname?.toLowerCase().includes(q) ||
            p.city?.toLowerCase().includes(q) ||
            p.facebook?.toLowerCase().includes(q) ||
            p.instagram?.toLowerCase().includes(q) ||
            p.linkedin?.toLowerCase().includes(q) ||
            p.github?.toLowerCase().includes(q) ||
            p.whatsapp?.toLowerCase().includes(q)
        );
      },

      getFavorites: () => get().people.filter((p) => p.isFavorite),

      toggleFavorite: (personId) =>
        set((state) => ({
          people: state.people.map((p) =>
            p.id === personId
              ? { ...p, isFavorite: !p.isFavorite, updatedAt: new Date().toISOString() }
              : p
          ),
        })),
    }),
    {
      name: 'linksphere-people',
      version: 3,
      migrate: (persistedState: any, version: number) => {
        // Migration from version 1 to 2: Added tags, customFields, notes arrays
        if (version === 1) {
          return {
            ...persistedState,
            people: (persistedState.people || []).map((p: any) => ({
              ...p,
              tags: p.tags || [],
              customFields: p.customFields || [],
              notes: p.notes || [],
            })),
            relationships: persistedState.relationships || [],
            timeline: persistedState.timeline || [],
            attachments: persistedState.attachments || [],
          };
        }
        // Migration from version 2 to 3: Ensure all people have relationshipType
        if (version === 2) {
          return {
            ...persistedState,
            people: (persistedState.people || []).map((p: any) => ({
              ...p,
              relationshipType: p.relationshipType || 'Friend',
              relationshipStrength: p.relationshipStrength || 3,
            })),
          };
        }
        return persistedState;
      },
    }

  )
);
