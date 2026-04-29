import { Routes, Route } from 'react-router-dom';
import { NavTabs } from './components/shared/NavTabs';
import { Metronome } from './components/shared/Metronome';
import { ExercisesPage } from './pages/ExercisesPage';
import { RoutinePage } from './pages/RoutinePage';
import { ProgressPage } from './pages/ProgressPage';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 flex flex-col pb-16">
      <NavTabs />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        <Routes>
          <Route path="/" element={<ExercisesPage />} />
          <Route path="/routine" element={<RoutinePage />} />
          <Route path="/progress" element={<ProgressPage />} />
        </Routes>
      </main>
      <Metronome />
    </div>
  );
}
