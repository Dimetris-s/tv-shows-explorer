import { formatClock } from '@/lib/dates';

export const formatUpdatedAt = (updatedAt: number | null) =>
  updatedAt ? `Обновлено в ${formatClock(updatedAt)}` : '';
