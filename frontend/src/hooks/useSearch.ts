import { useState, useMemo } from 'react';
import { usePeopleStore } from '../stores/peopleStore';

export function useSearch() {
  const [query, setQuery] = useState('');
  const people = usePeopleStore((s) => s.people);

  const results = useMemo(() => {
    if (!query.trim()) return [];

    const q = query.toLowerCase();
    return people.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.nickname && p.nickname.toLowerCase().includes(q)) ||
        (p.email && p.email.toLowerCase().includes(q)) ||
        (p.phone && p.phone.toLowerCase().includes(q)) ||
        (p.city && p.city.toLowerCase().includes(q)) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(q))) ||
        (p.categories && p.categories.some((c) => c.toLowerCase().includes(q)))
    );
  }, [query, people]);

  return {
    query,
    setQuery,
    results,
    isSearching: query.trim().length > 0,
  };
}
