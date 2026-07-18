import type { Person, Relationship } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  // Handle 204 No Content
  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

export const api = {
  // People
  getPeople: () => request<Person[]>('/people'),
  getPerson: (id: number) => request<Person>(`/people/${id}`),
  createPerson: (data: Partial<Person>) =>
    request<Person>('/people', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updatePerson: (id: number, data: Partial<Person>) =>
    request<Person>(`/people/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deletePerson: (id: number) =>
    request<void>(`/people/${id}`, { method: 'DELETE' }),
  searchPeople: (query: string) =>
    request<Person[]>(`/people/search?q=${encodeURIComponent(query)}`),
  getFavorites: () => request<Person[]>('/people/favorites'),
  getBirthdays: () => request<Person[]>('/people/birthdays'),

  // Relationships
  getRelationships: () => request<Relationship[]>('/relationships'),
  getRelationshipsForPerson: (personId: number) =>
    request<Relationship[]>(`/relationships/for-person/${personId}`),
  createRelationship: (data: Partial<Relationship>) =>
    request<Relationship>('/relationships', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateRelationship: (id: number, data: Partial<Relationship>) =>
    request<Relationship>(`/relationships/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteRelationship: (id: number) =>
    request<void>(`/relationships/${id}`, { method: 'DELETE' }),
};
