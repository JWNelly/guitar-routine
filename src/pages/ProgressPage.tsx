import { useSessions } from '../hooks/useSessions';
import { Calendar } from '../components/progress/Calendar';
import { StatsPanel } from '../components/progress/StatsPanel';

export function ProgressPage() {
  const { sessions } = useSessions();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Progress</h1>
        <p className="text-zinc-500 text-sm mt-0.5">Track your practice history</p>
      </div>

      <StatsPanel sessions={sessions} />
      <Calendar sessions={sessions} />

      {sessions.length === 0 && (
        <div className="text-center py-8 text-zinc-500">
          <p className="text-sm">Complete and log a session to start tracking your progress</p>
        </div>
      )}

      <div className="bg-zinc-800 border border-zinc-700 border-dashed rounded-xl p-4 text-center">
        <p className="text-zinc-500 text-sm">More detailed stats coming soon</p>
      </div>
    </div>
  );
}
