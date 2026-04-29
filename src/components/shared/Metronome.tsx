import { useRef } from 'react';
import { useMetronome } from '../../hooks/useMetronome';

export function Metronome() {
  const { bpm, setBpm, isPlaying, toggle } = useMetronome();
  const tapTimesRef = useRef<number[]>([]);

  function handleTap() {
    const now = Date.now();
    tapTimesRef.current.push(now);
    if (tapTimesRef.current.length > 4) tapTimesRef.current.shift();
    const times = tapTimesRef.current;
    if (times.length >= 2) {
      const intervals = times.slice(1).map((t, i) => t - times[i]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      setBpm(Math.round(60000 / avg));
    }
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-700 z-40">
      <div className="max-w-4xl mx-auto px-4 py-2 flex items-center gap-4">
        <span className="text-zinc-400 text-sm font-medium hidden sm:block">Metronome</span>
        <button
          onClick={toggle}
          className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
            isPlaying
              ? 'bg-amber-500 text-zinc-900 hover:bg-amber-400'
              : 'bg-zinc-700 text-zinc-200 hover:bg-zinc-600'
          }`}
        >
          {isPlaying ? '■ Stop' : '▶ Start'}
        </button>
        <div className="flex items-center gap-2 flex-1">
          <input
            type="range"
            min={40}
            max={240}
            value={bpm}
            onChange={e => setBpm(Number(e.target.value))}
            className="flex-1 accent-amber-500 cursor-pointer"
          />
          <span className="text-amber-400 font-mono text-sm w-12 text-right">{bpm}</span>
          <span className="text-zinc-500 text-xs">BPM</span>
        </div>
        <button
          onClick={handleTap}
          className="px-3 py-1.5 bg-zinc-700 hover:bg-zinc-600 text-zinc-200 rounded text-sm font-medium transition-colors"
        >
          Tap
        </button>
      </div>
    </div>
  );
}
