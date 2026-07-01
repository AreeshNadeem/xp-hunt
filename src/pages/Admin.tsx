import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import PixelButton from '../components/PixelButton';
import { useAuthStore } from '../store/useAuthStore';
import type { Quest, QuestCategory } from '../types';
import { CATEGORY_META } from '../types';

export default function Admin() {
  const { user } = useAuthStore();
  const [suggestedQuests, setSuggestedQuests] = useState<Quest[]>([]);
  const [editingQuest, setEditingQuest] = useState<Quest | null>(null);

  // Load suggested quests
  useEffect(() => {
    const stored = localStorage.getItem('xp_hunt_suggested_quests');
    if (stored) {
      setSuggestedQuests(JSON.parse(stored));
    }
  }, []);

  // Save changes
  const saveSuggested = (updatedList: Quest[]) => {
    setSuggestedQuests(updatedList);
    localStorage.setItem('xp_hunt_suggested_quests', JSON.stringify(updatedList));
  };

  // Reject / Delete
  const handleReject = (id: string) => {
    const updated = suggestedQuests.filter((q) => q.id !== id);
    saveSuggested(updated);
  };

  // Start Edit
  const startEdit = (quest: Quest) => {
    setEditingQuest({ ...quest });
  };

  // Save Edit Specs
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQuest) return;

    const updated = suggestedQuests.map((q) => (q.id === editingQuest.id ? editingQuest : q));
    saveSuggested(updated);
    setEditingQuest(null);
  };

  // Approve Quest
  const handleApprove = (quest: Quest) => {
    // 1. Remove from suggestions
    const updatedSuggestions = suggestedQuests.filter((q) => q.id !== quest.id);
    saveSuggested(updatedSuggestions);

    // 2. Add to approved quests list
    const cachedApproved = localStorage.getItem('xp_hunt_custom_quests');
    const approvedQuests: Quest[] = cachedApproved ? JSON.parse(cachedApproved) : [];
    
    // Add if not already present
    if (!approvedQuests.some((q) => q.id === quest.id)) {
      approvedQuests.push(quest);
      localStorage.setItem('xp_hunt_custom_quests', JSON.stringify(approvedQuests));
    }

    alert(`Quest "${quest.title}" has been approved and formatting specs have been finalized! It is now live.`);
  };

  if (!user || !user.is_admin) {
    return (
      <div className="min-h-screen flex flex-col bg-sky">
        <Navbar />
        <main className="flex-1 bg-cloud px-6 py-12 flex flex-col items-center justify-center">
          <div className="pixel-border bg-white p-8 max-w-sm text-center">
            <h1 className="font-pixel text-sm text-ink mb-3">ACCESS DENIED</h1>
            <p className="font-body text-xs text-ink/70 mb-5">
              Only authorized game admins can review and adjust the Quest Pipeline. Please log in as an administrator.
            </p>
            <p className="font-body text-xs font-bold text-ink mb-4">
              Try logging in with: <code className="bg-cloud px-1 py-0.5">admin@xphunt.pk</code>
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-sky">
      <Navbar />

      <main className="flex-1 bg-cloud px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
          <Sidebar />

          <div className="flex-1">
            <div className="mb-6">
              <span className="pixel-border inline-flex items-center gap-1.5 bg-marigold px-3 py-1 font-pixel text-[9px] text-ink uppercase mb-2">
                ⚙️ Admin Control Panel
              </span>
              <h1 className="font-pixel text-base text-ink font-bold">Suggested Quests Review</h1>
              <p className="font-body text-xs text-ink/70 mt-1">
                Refine, format, and push user-suggested quests to the live XP Hunt feed.
              </p>
            </div>

            {/* Editing Dialog Mode */}
            {editingQuest && (
              <div className="pixel-border bg-white p-5 mb-8">
                <h2 className="font-pixel text-xs text-ink mb-4">Edit Quest Specs Pipeline</h2>
                <form onSubmit={handleSaveEdit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="font-body font-bold text-xs text-ink">
                    Title
                    <input
                      type="text"
                      value={editingQuest.title}
                      onChange={(e) => setEditingQuest({ ...editingQuest, title: e.target.value })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud"
                      required
                    />
                  </label>

                  <label className="font-body font-bold text-xs text-ink">
                    Category
                    <select
                      value={editingQuest.category}
                      onChange={(e) => setEditingQuest({ ...editingQuest, category: e.target.value as QuestCategory })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud"
                    >
                      {Object.keys(CATEGORY_META).map((key) => (
                        <option key={key} value={key}>
                          {CATEGORY_META[key as QuestCategory].label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="font-body font-bold text-xs text-ink">
                    City
                    <input
                      type="text"
                      value={editingQuest.city}
                      onChange={(e) => setEditingQuest({ ...editingQuest, city: e.target.value })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud"
                      required
                    />
                  </label>

                  <label className="font-body font-bold text-xs text-ink">
                    Area
                    <input
                      type="text"
                      value={editingQuest.area}
                      onChange={(e) => setEditingQuest({ ...editingQuest, area: e.target.value })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud"
                    />
                  </label>

                  <label className="font-body font-bold text-xs text-ink">
                    Time Estimate (e.g. 2 hrs)
                    <input
                      type="text"
                      value={editingQuest.timeEstimate}
                      onChange={(e) => setEditingQuest({ ...editingQuest, timeEstimate: e.target.value })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud"
                      required
                    />
                  </label>

                  <label className="font-body font-bold text-xs text-ink">
                    Budget (e.g. Rs. 200)
                    <input
                      type="text"
                      value={editingQuest.budgetPkr}
                      onChange={(e) => setEditingQuest({ ...editingQuest, budgetPkr: e.target.value })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud"
                      required
                    />
                  </label>

                  <label className="font-body font-bold text-xs text-ink">
                    XP Reward Points
                    <input
                      type="number"
                      value={editingQuest.xp}
                      onChange={(e) => setEditingQuest({ ...editingQuest, xp: Number(e.target.value) })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud"
                      required
                    />
                  </label>

                  <label className="font-body font-bold text-xs text-ink">
                    Difficulty (1 to 5)
                    <select
                      value={editingQuest.difficulty}
                      onChange={(e) => setEditingQuest({ ...editingQuest, difficulty: Number(e.target.value) as any })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud"
                    >
                      <option value="1">1 (Beginner)</option>
                      <option value="2">2 (Easy)</option>
                      <option value="3">3 (Normal)</option>
                      <option value="4">4 (Hard)</option>
                      <option value="5">5 (Legendary)</option>
                    </select>
                  </label>

                  <label className="font-body font-bold text-xs text-ink md:col-span-2">
                    Description
                    <textarea
                      value={editingQuest.description}
                      onChange={(e) => setEditingQuest({ ...editingQuest, description: e.target.value })}
                      className="pixel-border w-full mt-1 px-2.5 py-1.5 font-body text-xs bg-cloud resize-none"
                      rows={3}
                      required
                    />
                  </label>

                  <div className="flex gap-2 md:col-span-2 mt-2">
                    <PixelButton type="submit" tone="leaf">
                      SAVE SPEC CHANGES
                    </PixelButton>
                    <PixelButton type="button" tone="cloud" onClick={() => setEditingQuest(null)}>
                      CANCEL
                    </PixelButton>
                  </div>
                </form>
              </div>
            )}

            {/* List Pipeline */}
            <div className="flex flex-col gap-4">
              {suggestedQuests.length === 0 ? (
                <div className="pixel-border bg-white text-center py-10 font-body text-xs text-ink/60">
                  📦 No pending quests in the admin review queue.
                </div>
              ) : (
                suggestedQuests.map((quest) => (
                  <div key={quest.id} className="pixel-border bg-white p-4 flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-pixel text-[9px] bg-sky px-2 py-0.5 text-ink uppercase">
                          {quest.category}
                        </span>
                        <span className="font-body text-xs font-extrabold text-ink/65">
                          {quest.area}, {quest.city}
                        </span>
                      </div>
                      <h4 className="font-body font-extrabold text-ink text-sm">{quest.title}</h4>
                      <p className="font-body text-xs text-ink/75 mt-1.5">{quest.description}</p>
                      <div className="mt-3 flex flex-wrap gap-4 font-body text-[11px] text-ink/60">
                        <span>🕒 {quest.timeEstimate}</span>
                        <span>💰 {quest.budgetPkr}</span>
                        <span>⭐ Difficulty: {quest.difficulty}/5</span>
                        <span className="text-marigold-deep font-bold">✨ XP: {quest.xp}</span>
                      </div>
                    </div>

                    <div className="flex md:flex-col justify-end gap-2 shrink-0">
                      <PixelButton tone="leaf" onClick={() => handleApprove(quest)}>
                        APPROVE & GO LIVE
                      </PixelButton>
                      <PixelButton tone="lavender" onClick={() => startEdit(quest)}>
                        EDIT SPECS
                      </PixelButton>
                      <PixelButton tone="blossom" onClick={() => handleReject(quest.id)}>
                        REJECT
                      </PixelButton>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
