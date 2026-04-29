import { useState } from 'react';
import type { Session } from '../../types';
import { getDaysInMonth, getFirstWeekday } from '../../utils/statsHelpers';

interface Props {
  sessions: Session[];
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export function Calendar({ sessions }: Props) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const practicedDays = new Set(sessions.map(s => s.date));
  const todayStr = today.toLocaleDateString('sv');

  function prevMonth() {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  }

  function nextMonth() {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  }

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstWeekday = getFirstWeekday(viewYear, viewMonth);
  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  function dateStr(day: number) {
    return `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="text-zinc-400 hover:text-zinc-100 px-2 py-1 rounded hover:bg-zinc-700 transition-colors">‹</button>
        <span className="text-zinc-100 font-semibold">{MONTHS[viewMonth]} {viewYear}</span>
        <button onClick={nextMonth} className="text-zinc-400 hover:text-zinc-100 px-2 py-1 rounded hover:bg-zinc-700 transition-colors">›</button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS.map(d => (
          <div key={d} className="text-zinc-500 text-xs text-center font-medium py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const ds = dateStr(day);
          const practiced = practicedDays.has(ds);
          const isToday = ds === todayStr;
          return (
            <div
              key={i}
              className={`relative aspect-square flex items-center justify-center rounded-lg text-sm transition-colors
                ${isToday ? 'ring-1 ring-amber-500' : ''}
                ${practiced ? 'bg-amber-500/20 text-amber-300' : 'text-zinc-400'}
              `}
            >
              {day}
              {practiced && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-amber-500 rounded-full" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
