import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAppState } from '../../state/store';
import { EnergyLevel, LocationContext, QuestAudience, SensoryCost, TimeBucket } from '../../types/domain';

interface CustomQuestModalProps {
  onClose: () => void;
}

export const CustomQuestModal: React.FC<CustomQuestModalProps> = ({ onClose }) => {
  const { state, dispatch } = useAppState();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState<LocationContext | 'any'>(state.locationContext);
  const [audience, setAudience] = useState<QuestAudience>('outing_kids');
  const [energy, setEnergy] = useState<EnergyLevel>('low');
  const [timeBucket, setTimeBucket] = useState<TimeBucket>('15_30m');
  const [sensoryCost, setSensoryCost] = useState<SensoryCost>('low');
  const [durationLabel, setDurationLabel] = useState('30 min · R$0');
  const [whyItWorks, setWhyItWorks] = useState('');
  const [checklistText, setChecklistText] = useState(
    'Give 9–13yos a 30-min screen warning\nPack water bottles and homemade snacks\nPre-check free parking / route'
  );
  const [scriptEn, setScriptEn] = useState('');
  const [scriptPtBr, setScriptPtBr] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const checklist = checklistText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    dispatch({
      type: 'ADD_CUSTOM_QUEST',
      quest: {
        id: `cq-${Date.now()}`,
        title: title.trim(),
        location,
        audience,
        energy,
        timeBucket,
        sensoryCost,
        recommendedWeather: ['euthymic', 'adhd_overwhelm'],
        durationLabel: durationLabel.trim() || 'R$0',
        whyItWorks:
          whyItWorks.trim() ||
          'Zero-cost, touch-free care planned with 100% of the executive load handled by you.',
        executiveChecklist: checklist.length > 0 ? checklist : ['Handle all prep quietly before inviting her'],
        verbalScript: scriptEn.trim()
          ? { en: scriptEn.trim(), ptBr: scriptPtBr.trim() || scriptEn.trim() }
          : undefined,
        isCustom: true,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/45 p-4">
      <form
        onSubmit={handleSubmit}
        className="my-8 w-full max-w-lg space-y-3 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Add Custom $0 Outing or Touch-Free Care</h3>
          <button type="button" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <label className="block text-xs">
          <span className="font-medium">Quest Title *</span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Free county creek trail + sunset thermos"
            className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
          />
        </label>

        <div className="grid grid-cols-3 gap-2 text-xs">
          <label className="block">
            <span className="font-medium">Location</span>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value as LocationContext | 'any')}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-2 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            >
              <option value="us_home">US Home</option>
              <option value="brazil_visit">Brazil Visit</option>
              <option value="long_distance">Long-Distance</option>
              <option value="any">Any Location</option>
            </select>
          </label>
          <label className="block">
            <span className="font-medium">Type</span>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value as QuestAudience)}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-2 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            >
              <option value="outing_kids">Outing with 3 Kids</option>
              <option value="outing_couple">Couple Micro-Escape</option>
              <option value="touch_free_affection">Solo Care for Her</option>
              <option value="autistic_recharge">My Autistic Recharge</option>
            </select>
          </label>
          <label className="block">
            <span className="font-medium">Time</span>
            <select
              value={timeBucket}
              onChange={(e) => setTimeBucket(e.target.value as TimeBucket)}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-2 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            >
              <option value="5m">5 Min</option>
              <option value="15_30m">15–30 Min</option>
              <option value="1_2h">1–2 Hours</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="block">
            <span className="font-medium">Energy</span>
            <select
              value={energy}
              onChange={(e) => setEnergy(e.target.value as EnergyLevel)}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-2 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label className="block">
            <span className="font-medium">Sensory Cost</span>
            <select
              value={sensoryCost}
              onChange={(e) => setSensoryCost(e.target.value as SensoryCost)}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-2 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            >
              <option value="low">Low (Safe)</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <label className="block text-xs">
          <span className="font-medium">Duration / Cost Label</span>
          <input
            type="text"
            value={durationLabel}
            onChange={(e) => setDurationLabel(e.target.value)}
            className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
          />
        </label>

        <label className="block text-xs">
          <span className="font-medium">Why It Helps Her Nervous System</span>
          <textarea
            rows={2}
            value={whyItWorks}
            onChange={(e) => setWhyItWorks(e.target.value)}
            className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
          />
        </label>

        <label className="block text-xs">
          <span className="font-medium">Your 100% Executive Load Checklist (1 step per line)</span>
          <textarea
            rows={3}
            value={checklistText}
            onChange={(e) => setChecklistText(e.target.value)}
            className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
          />
        </label>

        <div className="grid gap-2 sm:grid-cols-2 text-xs">
          <label className="block">
            <span className="font-medium">Invite / Affirmation (EN, optional)</span>
            <input
              type="text"
              value={scriptEn}
              onChange={(e) => setScriptEn(e.target.value)}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            />
          </label>
          <label className="block">
            <span className="font-medium">Portuguese (PT-BR, optional)</span>
            <input
              type="text"
              value={scriptPtBr}
              onChange={(e) => setScriptPtBr(e.target.value)}
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            />
          </label>
        </div>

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
            Save Custom Quest
          </button>
        </div>
      </form>
    </div>
  );
};
