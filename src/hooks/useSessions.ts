import type { Session } from '../types';
import { STORAGE_KEYS } from '../types';
import { useLocalStorage } from './useLocalStorage';

export function useSessions() {
  const [sessions, setSessions] = useLocalStorage<Session[]>(STORAGE_KEYS.SESSIONS, []);

  function logSession(data: Omit<Session, 'id'>) {
    const session: Session = { ...data, id: crypto.randomUUID() };
    setSessions(prev => [...prev, session]);
  }

  return { sessions, logSession };
}
