import { useState } from 'react';
import type { Exercise } from '../../types';

type FormData = Omit<Exercise, 'id' | 'createdAt'>;

interface Props {
  initialValues?: Exercise;
  categories: string[];
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
}

const empty: FormData = {
  name: '',
  category: '',
  expectedDuration: 5,
  referenceLink: '',
  backingTrackPath: '',
  description: '',
  required: false,
};

export function ExerciseForm({ initialValues, categories, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<FormData>(initialValues ? {
    name: initialValues.name,
    category: initialValues.category,
    expectedDuration: initialValues.expectedDuration,
    referenceLink: initialValues.referenceLink,
    backingTrackPath: initialValues.backingTrackPath,
    description: initialValues.description,
    required: initialValues.required,
  } : empty);

  const [error, setError] = useState('');

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm(f => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) { setError('Name is required.'); return; }
    if (!form.category.trim()) { setError('Category is required.'); return; }
    if (form.expectedDuration <= 0) { setError('Duration must be greater than 0.'); return; }
    onSubmit(form);
  }

  const inputCls = 'w-full bg-zinc-700 border border-zinc-600 rounded-lg px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 text-sm';
  const labelCls = 'block text-zinc-300 text-sm font-medium mb-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={labelCls}>Exercise Name *</label>
        <input className={inputCls} value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. A Minor Pentatonic Scale Run" />
      </div>

      <div>
        <label className={labelCls}>Category *</label>
        <input
          className={inputCls}
          value={form.category}
          onChange={e => set('category', e.target.value)}
          placeholder="e.g. Scales, Chords, Technique"
          list="category-list"
        />
        <datalist id="category-list">
          {categories.map(c => <option key={c} value={c} />)}
        </datalist>
      </div>

      <div>
        <label className={labelCls}>Expected Duration (minutes) *</label>
        <input
          className={inputCls}
          type="number"
          min={1}
          value={form.expectedDuration}
          onChange={e => set('expectedDuration', Number(e.target.value))}
        />
      </div>

      <div>
        <label className={labelCls}>Reference Link</label>
        <input className={inputCls} value={form.referenceLink} onChange={e => set('referenceLink', e.target.value)} placeholder="https://..." />
      </div>

      <div>
        <label className={labelCls}>Backing Track Path</label>
        <input className={inputCls} value={form.backingTrackPath} onChange={e => set('backingTrackPath', e.target.value)} placeholder="/path/to/project.band" />
        <p className="text-zinc-500 text-xs mt-1">Path to your GarageBand project — use "Copy Path" button to open it</p>
      </div>

      <div>
        <label className={labelCls}>Description</label>
        <textarea
          className={`${inputCls} resize-none`}
          rows={3}
          value={form.description}
          onChange={e => set('description', e.target.value)}
          placeholder="Notes, instructions, or goals for this exercise..."
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          id="required-toggle"
          type="checkbox"
          checked={form.required}
          onChange={e => set('required', e.target.checked)}
          className="w-4 h-4 accent-amber-500 cursor-pointer"
        />
        <label htmlFor="required-toggle" className="text-zinc-300 text-sm cursor-pointer">
          Required exercise (always included in routines)
        </label>
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold py-2 rounded-lg transition-colors">
          {initialValues ? 'Save Changes' : 'Add Exercise'}
        </button>
        <button type="button" onClick={onCancel} className="flex-1 bg-zinc-700 hover:bg-zinc-600 text-zinc-200 py-2 rounded-lg transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
