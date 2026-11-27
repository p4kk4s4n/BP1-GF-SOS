import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAppState } from '../../state/store';
import { RitualCategory } from '../../types/domain';

interface CustomRitualModalProps {
  onClose: () => void;
}

export const CustomRitualModal: React.FC<CustomRitualModalProps> = ({ onClose }) => {
  const { dispatch } = useAppState();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<RitualCategory>('sensory_reset');
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [instructions, setInstructions] = useState('');
  const [scriptEn, setScriptEn] = useState('');
  const [scriptPtBr, setScriptPtBr] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !instructions.trim()) return;
    dispatch({
      type: 'ADD_CUSTOM_RITUAL',
      ritual: {
        id: `cr-${Date.now()}`,
        title: title.trim(),
        category,
        durationMinutes: Math.max(1, Number(durationMinutes) || 10),
        instructions: instructions.trim(),
        script: scriptEn.trim()
          ? { en: scriptEn.trim(), ptBr: scriptPtBr.trim() || scriptEn.trim() }
          : undefined,
        isCustom: true,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-3 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Add Custom Recovery Ritual</h3>
          <button type="button" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <label className="block text-xs">
          <span className="font-medium">Ritual Title *</span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., 15-min garage tinkering + brown noise"
            className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
          />
        </label>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="block">
            <span className="font-medium">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as RitualCategory)}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-2 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            >
              <option value="sensory_reset">Sensory Reset</option>
              <option value="unmasking">Safe Unmasking</option>
              <option value="special_interest">Special Interest</option>
              <option value="green_zone_script">Green-Zone Script</option>
            </select>
          </label>
          <label className="block">
            <span className="font-medium">Minutes</span>
            <input
              type="number"
              min={1}
              max={120}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
            />
          </label>
        </div>

        <label className="block text-xs">
          <span className="font-medium">Instructions *</span>
          <textarea
            rows={3}
            required
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
          />
        </label>

        {category === 'green_zone_script' && (
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <label className="block">
              <span className="font-medium">Script (EN)</span>
              <textarea
                rows={2}
                value={scriptEn}
                onChange={(e) => setScriptEn(e.target.value)}
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-2.5 py-1.5 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <label className="block">
              <span className="font-medium">Script (PT-BR)</span>
              <textarea
                rows={2}
                value={scriptPtBr}
                onChange={(e) => setScriptPtBr(e.target.value)}
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-2.5 py-1.5 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-sand-border px-3.5 py-2 text-xs font-medium dark:border-dusk-border"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-sage px-4 py-2 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
          >
            Save Ritual
          </button>
        </div>
      </form>
    </div>
  );
};
