export const formatDate = (date: string): string => {
  try {
    const [year, month, day] = date.split('-');
    if (!year || !month || !day) {
      return 'Некорректная дата';
    }
    return `${day}.${month}.${year}`;
  } catch {
    return 'Некорректная дата';
  }
};

export const getNextWateringDate = (lastWatered: string, repeat: 'daily' | 'weekly' | 'none'): string | null => {
  if (repeat === 'none') return null;

  const date = new Date(lastWatered);
  const daysToAdd = repeat === 'daily' ? 1 : 7;
  date.setDate(date.getDate() + daysToAdd);

  return date.toISOString().split('T')[0];
}; 