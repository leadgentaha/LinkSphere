import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { usePeopleStore } from '../stores/peopleStore';
import { Card } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { calculateBirthdayInfo, sortByUpcomingBirthday } from '../utils/birthday';
import { Calendar, Cake, Clock } from 'lucide-react';

export function BirthdaysPage() {
  const { people } = usePeopleStore();

  const { today, tomorrow, thisWeek, thisMonth, nextMonth } = useMemo(() => {
    const withBirthdays = people.filter((p) => p.birthday);
    const sorted = sortByUpcomingBirthday(withBirthdays as any) as typeof withBirthdays;

    const today: typeof people = [];
    const tomorrow: typeof people = [];
    const thisWeek: typeof people = [];
    const thisMonth: typeof people = [];
    const nextMonth: typeof people = [];

    sorted.forEach((person) => {
      if (!person.birthday) return;
      const info = calculateBirthdayInfo(person.birthday);
      if (!info) return;

      if (info.isToday) today.push(person);
      else if (info.isTomorrow) tomorrow.push(person);
      else if (info.isThisWeek) thisWeek.push(person);
      else if (info.isThisMonth) thisMonth.push(person);
      else nextMonth.push(person);
    });

    return { today, tomorrow, thisWeek, thisMonth, nextMonth };
  }, [people]);

  const renderSection = (title: string, peopleList: typeof people, icon?: React.ReactNode) => {
    if (peopleList.length === 0) return null;

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            {title}
          </h2>
          <Badge variant="default" size="sm">
            {peopleList.length}
          </Badge>
        </div>
        <div className="grid gap-3">
          {peopleList.map((person) => {
            const info = person.birthday ? calculateBirthdayInfo(person.birthday) : null;
            return (
              <Card key={person.id} hover>
                <div className="flex items-center gap-4">
                  <Avatar src={person.profilePicture} name={person.name} size="md" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {person.name}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {info ? `Turns ${info.age + 1} · ${info.daysRemaining} days away` : ''}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {info ? `${info.date.getMonth() + 1}/${info.date.getDate()}` : ''}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto px-4 py-6 space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          Birthdays
        </h1>
        <p className="text-neutral-500 mt-1">Never miss a birthday</p>
      </div>

      {people.filter((p) => p.birthday).length === 0 ? (
        <div className="text-center py-12">
          <Cake size={48} className="mx-auto text-neutral-300 mb-4" />
          <p className="text-neutral-500">No birthdays saved yet</p>
          <p className="text-sm text-neutral-400 mt-1">
            Add birthdays to people's profiles to see them here
          </p>
        </div>
      ) : (
        <>
          {renderSection('Today', today, <Calendar size={18} className="text-green-500" />)}
          {renderSection('Tomorrow', tomorrow, <Clock size={18} className="text-amber-500" />)}
          {renderSection('This Week', thisWeek, <Calendar size={18} className="text-blue-500" />)}
          {renderSection('This Month', thisMonth, <Calendar size={18} className="text-purple-500" />)}
          {renderSection('Next Month', nextMonth, <Calendar size={18} className="text-neutral-400" />)}
        </>
      )}
    </motion.div>
  );
}
