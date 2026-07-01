import { useMemo, useState, useEffect } from 'react';
import { QUESTS } from '../data/quests';
import { CATEGORY_META } from '../types';
import type { Quest, QuestCategory } from '../types';
import CategoryChip from './CategoryChip';
import QuestCard from './QuestCard';

export default function QuestGrid({ onAccept }: { onAccept?: (q: Quest) => void }) {
  const [active, setActive] = useState<QuestCategory | 'all'>('all');
  const [allQuests, setAllQuests] = useState<Quest[]>(QUESTS);

  // Sync approved custom quests from local storage
  useEffect(() => {
    const cachedApproved = localStorage.getItem('xp_hunt_custom_quests');
    if (cachedApproved) {
      const custom: Quest[] = JSON.parse(cachedApproved);
      // Merge unique based on id
      const merged = [...QUESTS];
      custom.forEach((q) => {
        if (!merged.some((m) => m.id === q.id)) {
          merged.push(q);
        }
      });
      setAllQuests(merged);
    }
  }, []);

  const filtered = useMemo(
    () => (active === 'all' ? allQuests : allQuests.filter((q) => q.category === active)),
    [active, allQuests]
  );

  return (
    <section>
      <div className="flex flex-wrap gap-2 mb-6">
        <CategoryChip label="All" active={active === 'all'} onClick={() => setActive('all')} />
        {(Object.keys(CATEGORY_META) as QuestCategory[]).map((cat) => (
          <CategoryChip
            key={cat}
            label={CATEGORY_META[cat].label}
            active={active === cat}
            onClick={() => setActive(cat)}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((quest) => (
          <QuestCard key={quest.id} quest={quest} onAccept={onAccept} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="font-body text-ink/70 text-center py-10">
          No quests in this category yet — check back soon, or add one yourself.
        </p>
      )}
    </section>
  );
}
