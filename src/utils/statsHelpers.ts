import type { Session } from '../types';

export function getStreak(sessions: Session[]): number {
  const practicedDays = new Set(sessions.map(s => s.date));
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toLocaleDateString('sv');
    if (practicedDays.has(dateStr)) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}

export function getTotalMinutes(sessions: Session[]): number {
  return sessions.reduce((sum, s) => sum + s.totalDurationMinutes, 0);
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstWeekday(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}
