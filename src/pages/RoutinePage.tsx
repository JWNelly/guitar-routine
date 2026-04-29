import { useState } from 'react';
import type { Exercise, RoutineConfig, SessionExerciseLog } from '../types';
import { useExercises } from '../hooks/useExercises';
import { useSessions } from '../hooks/useSessions';
import { generateRoutine } from '../utils/routineGenerator';
import { ConfigureStep } from '../components/routine/ConfigureStep';
import { GenerateStep } from '../components/routine/GenerateStep';
import { ActiveSession } from '../components/routine/ActiveSession';
import { SessionComplete } from '../components/routine/SessionComplete';

type Step = 'configure' | 'generate' | 'active' | 'complete';

export function RoutinePage() {
  const { exercises } = useExercises();
  const { logSession } = useSessions();

  const [step, setStep] = useState<Step>('configure');
  const [config, setConfig] = useState<RoutineConfig>({ categoryCounts: [] });
  const [routine, setRoutine] = useState<Exercise[]>([]);
  const [sessionLogs, setSessionLogs] = useState<SessionExerciseLog[]>([]);
  const [sessionStart, setSessionStart] = useState(0);

  function handleGenerate() {
    const generated = generateRoutine(exercises, config);
    setRoutine(generated);
    setStep('generate');
  }

  function handleRegenerate() {
    const generated = generateRoutine(exercises, config);
    setRoutine(generated);
  }

  function handleStart() {
    setSessionStart(Date.now());
    setStep('active');
  }

  function handleComplete(logs: SessionExerciseLog[]) {
    setSessionLogs(logs);
    setStep('complete');
  }

  function handleLog() {
    logSession({
      date: new Date().toLocaleDateString('sv'),
      startedAt: sessionStart,
      totalDurationMinutes: sessionLogs.reduce((sum, l) => sum + l.durationMinutes, 0),
      exercises: sessionLogs,
    });
    setStep('configure');
    setRoutine([]);
    setSessionLogs([]);
  }

  function handleNewSession() {
    setStep('configure');
    setRoutine([]);
    setSessionLogs([]);
  }

  return (
    <div>
      {step === 'configure' && (
        <ConfigureStep
          exercises={exercises}
          config={config}
          onChange={setConfig}
          onGenerate={handleGenerate}
        />
      )}
      {step === 'generate' && (
        <GenerateStep
          routine={routine}
          onStart={handleStart}
          onRegenerate={handleRegenerate}
          onBack={() => setStep('configure')}
        />
      )}
      {step === 'active' && (
        <ActiveSession routine={routine} onComplete={handleComplete} />
      )}
      {step === 'complete' && (
        <SessionComplete logs={sessionLogs} onLog={handleLog} onNewSession={handleNewSession} />
      )}
    </div>
  );
}
