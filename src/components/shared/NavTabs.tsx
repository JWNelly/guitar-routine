import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/', label: 'Exercises' },
  { to: '/routine', label: 'Routine' },
  { to: '/progress', label: 'Progress' },
];

export function NavTabs() {
  return (
    <nav className="bg-zinc-900 border-b border-zinc-700 sticky top-0 z-40">
      <div className="max-w-4xl mx-auto flex items-center justify-between px-4">
        <span className="text-amber-500 font-bold text-lg py-3">🎸 Guitar Routine</span>
        <div className="flex">
          {tabs.map(tab => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `px-4 py-4 text-sm font-medium border-b-2 transition-colors ${
                  isActive
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
