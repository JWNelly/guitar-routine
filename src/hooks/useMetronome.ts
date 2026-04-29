import { useState, useRef, useCallback } from 'react';

export function useMetronome() {
  const [bpm, setBpmState] = useState(90);
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const schedulerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const nextNoteTimeRef = useRef(0);
  const bpmRef = useRef(bpm);
  bpmRef.current = bpm;

  const scheduleNote = useCallback((time: number) => {
    const ctx = ctxRef.current!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 1000;
    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
    osc.start(time);
    osc.stop(time + 0.06);
  }, []);

  const scheduler = useCallback(() => {
    const ctx = ctxRef.current!;
    const lookahead = 0.1;
    while (nextNoteTimeRef.current < ctx.currentTime + lookahead) {
      scheduleNote(nextNoteTimeRef.current);
      nextNoteTimeRef.current += 60 / bpmRef.current;
    }
  }, [scheduleNote]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      if (schedulerRef.current) clearInterval(schedulerRef.current);
      schedulerRef.current = null;
      setIsPlaying(false);
    } else {
      if (!ctxRef.current) {
        ctxRef.current = new AudioContext();
      }
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume();
      }
      nextNoteTimeRef.current = ctxRef.current.currentTime;
      schedulerRef.current = setInterval(scheduler, 25);
      setIsPlaying(true);
    }
  }, [isPlaying, scheduler]);

  const setBpm = useCallback((value: number) => {
    const clamped = Math.min(240, Math.max(40, value));
    setBpmState(clamped);
  }, []);

  return { bpm, setBpm, isPlaying, toggle };
}
