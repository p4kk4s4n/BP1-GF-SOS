import React, { useMemo, useState } from 'react';
import { Plus, Search, Star, X } from 'lucide-react';
import { SEED_ENERGY_RITUALS } from '../../data/seedEnergy';
import { ALL_SCENARIOS } from '../../data/scenarios';
import { SEED_SOS_FLOWS } from '../../data/seedSos';
import { useAppState } from '../../state/store';
import { BilingualText } from '../../types/domain';
import { BilingualScriptCard } from '../layout/BilingualScriptCard';

interface VaultItem {
  id: string;
  title: string;
  tag: string;
  script: BilingualText;
  isCustom?: boolean;
}

export const ScriptVault: React.FC = () => {
  const { state, dispatch } = useAppState();
  const [query, setQuery] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newTag, setNewTag] = useState('LEAP / Boundary');
  const [newEn, setNewEn] = useState('');
  const [newPtBr, setNewPtBr] = useState('');

  const allItems = useMemo<VaultItem[]>(() => {
    const custom: VaultItem[] = state.customScripts.map((c) => ({
      ...c,
      isCustom: true,
    }));
    const fromSos: VaultItem[] = SEED_SOS_FLOWS.map((s) => ({
      id: `vault-${s.id}-timeout`,
      title: `Timeout Exit: ${s.title}`,
      tag: 'DBT FAST Timeout',
      script: s.timeoutScript,
    }));
    const fromGreenZone: VaultItem[] = SEED_ENERGY_RITUALS.filter((r) => r.script).map((r) => ({
      id: `vault-${r.id}`,
      title: r.title,
      tag: 'Green-Zone Autistic Need',
      script: r.script!,
    }));
    const fromScenarios: VaultItem[] = ALL_SCENARIOS.flatMap((sc) => [
      {
        id: `vault-${sc.id}`,
        title: sc.title,
        tag: sc.frameworks.join(' · '),
        script: sc.script,
      },
      {
        id: `vault-${sc.id}-exit`,
        title: `Boundary Exit: ${sc.title}`,
        tag: 'Escalation Exit Fallback',
        script: sc.boundaryFallback,
      },
    ]);
    return [...custom, ...fromGreenZone, ...fromSos, ...fromScenarios];
  }, [state.customScripts]);

  const filtered = allItems.filter((item) => {
    if (favoritesOnly && !state.favoriteScriptIds.includes(item.id)) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q) ||
      item.script.en.toLowerCase().includes(q) ||
      item.script.ptBr.toLowerCase().includes(q)
    );
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newEn.trim()) return;
    dispatch({
      type: 'ADD_CUSTOM_SCRIPT',
      script: {
        id: `cs-${Date.now()}`,
        title: newTitle.trim(),
        tag: newTag.trim() || 'Personal Script',
        script: {
          en: newEn.trim(),
          ptBr: newPtBr.trim() || newEn.trim(),
        },
      },
    });
    setNewTitle('');
    setNewEn('');
    setNewPtBr('');
    setShowModal(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-sand-muted dark:text-dusk-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search EN/PT-BR scripts, LEAP, FAST, kids..."
            className="w-full rounded-xl border border-sand-border bg-sand-card py-2 pl-9 pr-3 text-sm dark:border-dusk-border dark:bg-dusk-card"
          />
        </div>
        <button
          type="button"
          onClick={() => setFavoritesOnly((f) => !f)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium ${
            favoritesOnly
              ? 'border-sage bg-sage-soft text-sage dark:border-sage-dark dark:bg-sage-darkSoft dark:text-sage-dark'
              : 'border-sand-border bg-sand-card text-sand-muted dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted'
          }`}
        >
          <Star className="h-3.5 w-3.5" />
          <span>Favorites</span>
        </button>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3.5 py-2 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Custom Script</span>
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map((item) => {
          const isFav = state.favoriteScriptIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-md bg-sand-subtle px-2 py-0.5 text-[11px] font-medium text-sand-muted dark:bg-dusk-subtle dark:text-dusk-muted">
                    {item.isCustom ? `Custom · ${item.tag}` : item.tag}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold">{item.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'TOGGLE_FAVORITE_SCRIPT', scriptId: item.id })}
                  className="rounded-lg p-1.5 text-sand-muted hover:text-sand-text dark:text-dusk-muted"
                  aria-label="Favorite script"
                >
                  <Star className={`h-4 w-4 ${isFav ? 'fill-clay text-clay dark:fill-clay-dark dark:text-clay-dark' : ''}`} />
                </button>
              </div>
              <BilingualScriptCard label="Spoken Script" script={item.script} />
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="rounded-2xl border border-sand-border bg-sand-card p-6 text-center text-sm text-sand-muted dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted">
            No matching scripts found.
          </p>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <form
            onSubmit={handleAdd}
            className="w-full max-w-md space-y-3 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">Add Personal Script</h3>
              <button type="button" onClick={() => setShowModal(false)} aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <label className="block text-xs">
              <span className="font-medium">Title</span>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Calm check-in after kids' soccer"
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <label className="block text-xs">
              <span className="font-medium">Tag / Framework</span>
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <label className="block text-xs">
              <span className="font-medium">English Script *</span>
              <textarea
                rows={3}
                required
                value={newEn}
                onChange={(e) => setNewEn(e.target.value)}
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <label className="block text-xs">
              <span className="font-medium">Brazilian Portuguese (Optional)</span>
              <textarea
                rows={3}
                value={newPtBr}
                onChange={(e) => setNewPtBr(e.target.value)}
                placeholder="Deixe em branco para usar o texto principal"
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-xl border border-sand-border px-3.5 py-2 text-xs font-medium dark:border-dusk-border"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-sage px-4 py-2 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
              >
                Save Script
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
