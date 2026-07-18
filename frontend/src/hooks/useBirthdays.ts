import { useMemo } from 'react';
import { usePeopleStore } from '../stores/peopleStore';
import { getUpcomingBirthdays } from '../utils/birthday';

export function useBirthdays(daysAhead: number = 30) {
  const people = usePeopleStore((s) => s.people);

  const upcoming = useMemo(
    () => getUpcomingBirthdays(people, daysAhead),
    [people, daysAhead]
  );

  const sorted = useMemo(
    () =>
      [...upcoming].sort((a, b) => {
        const aDate = new Date(a.birthday!);
        const bDate = new Date(b.birthday!);
        const now = new Date();
        const aNext = new Date(now.getFullYear(), aDate.getMonth(), aDate.getDate());
        const bNext = new Date(now.getFullYear(), bDate.getMonth(), bDate.getDate());
        if (aNext < now) aNext.setFullYear(aNext.getFullYear() + 1);
        if (bNext < now) bNext.setFullYear(bNext.getFullYear() + 1);
        return aNext.getTime() - bNext.getTime();
      }),
    [upcoming]
  );

  return {
    birthdays: sorted,
    total: sorted.length,
  };
}
