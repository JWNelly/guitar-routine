import type { Session } from '../../types';
import { getStreak, getTotalMinutes } from '../../utils/statsHelpers';

interface Props {
  sessions: Session[];
}

export function StatsPanel({ sessions }: Props) {
  const streak = getStreak(sessions);
  const totalMinutes = getTotalMinutes(sessions);
  const totalHours = Math.floor(totalMinutes / 60);
  const remainingMins = Math.round(totalMinutes % 60);

  const stats = [
    { label: 'Current Streak', value: streak, unit: streak === 1 ? 'day' : 'days', highlight: streak > 0 },
    { label: 'Total Sessions', value: sessions.length, unit: 'sessions', highlight: false },
    { label: 'Total Time', value: totalHours > 0 ? `${totalHours}h ${remainingMins}m` : `${Math.round(totalMinutes)}m`, unit: '', highlight: false },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map(stat => (
        <div key={stat.label} className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 text-center">
          <div className={`text-2xl font-bold ${stat.highlight ? 'text-amber-400' : 'text-zinc-100'}`}>
            {stat.value}
          </div>
          {stat.unit && <div className="text-zinc-500 text-xs mt-0.5">{stat.unit}</div>}
          <div className="text-zinc-400 text-xs mt-1 font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
