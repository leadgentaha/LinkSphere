export interface BirthdayInfo {
  date: Date;
  age: number;
  daysRemaining: number;
  isToday: boolean;
  isTomorrow: boolean;
  isThisWeek: boolean;
  isThisMonth: boolean;
}

export function calculateBirthdayInfo(birthday: string): BirthdayInfo | null {
  if (!birthday) return null;
  
  const birthDate = new Date(birthday);
  const today = new Date();
  
  // Calculate age
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  // Calculate next birthday
  const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (nextBirthday < today) {
    nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
  }
  
  const daysRemaining = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  const isToday = 
    today.getMonth() === birthDate.getMonth() && 
    today.getDate() === birthDate.getDate();
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isTomorrow = 
    tomorrow.getMonth() === birthDate.getMonth() && 
    tomorrow.getDate() === birthDate.getDate();
  
  const weekEnd = new Date(today);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const isThisWeek = nextBirthday <= weekEnd;
  
  const monthEnd = new Date(today);
  monthEnd.setMonth(monthEnd.getMonth() + 1);
  const isThisMonth = nextBirthday <= monthEnd;
  
  return {
    date: birthDate,
    age,
    daysRemaining,
    isToday,
    isTomorrow,
    isThisWeek,
    isThisMonth,
  };
}

export function getAge(birthday: string): number | null {
  const info = calculateBirthdayInfo(birthday);
  return info?.age ?? null;
}

export function getDaysRemaining(birthday: string): number | null {
  const info = calculateBirthdayInfo(birthday);
  return info?.daysRemaining ?? null;
}

export function formatBirthday(birthday: string): string {
  const date = new Date(birthday);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function sortByUpcomingBirthday(people: { birthday?: string }[]): { birthday?: string }[] {
  return [...people].sort((a, b) => {
    const aInfo = a.birthday ? calculateBirthdayInfo(a.birthday) : null;
    const bInfo = b.birthday ? calculateBirthdayInfo(b.birthday) : null;
    
    if (!aInfo && !bInfo) return 0;
    if (!aInfo) return 1;
    if (!bInfo) return -1;
    
    return aInfo.daysRemaining - bInfo.daysRemaining;
  });
}

export function getUpcomingBirthdays<T extends { birthday?: string }>(people: T[], daysAhead: number = 30): T[] {
  return people.filter((p) => {
    if (!p.birthday) return false;
    const info = calculateBirthdayInfo(p.birthday);
    return info !== null && info.daysRemaining <= daysAhead;
  });
}
