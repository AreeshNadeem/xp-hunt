import { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import QuestGrid from '../components/QuestGrid';
import Footer from '../components/Footer';
import PixelButton from '../components/PixelButton';
import type { Quest, QuestCategory } from '../types';
import { CATEGORY_META } from '../types';
import { useAuthStore } from '../store/useAuthStore';

export default function Explore() {
  const { user, isGuest, acceptQuest } = useAuthStore();
  const [accepted, setAccepted] = useState<Quest | null>(null);
  
  // Form states for Suggest Quest
  const [showSuggestForm, setShowSuggestForm] = useState(false);
  const [suggestTitle, setSuggestTitle] = useState('');
  const [suggestCategory, setSuggestCategory] = useState<QuestCategory>('food');
  const [suggestCity, setSuggestCity] = useState('Lahore');
  const [suggestArea, setSuggestArea] = useState('');
  const [suggestTime, setSuggestTime] = useState('');
  const [suggestBudget, setSuggestBudget] = useState('');
  const [suggestDifficulty, setSuggestDifficulty] = useState<number>(3);
  const [suggestDesc, setSuggestDesc] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const handleQuestAccept = async (quest: Quest) => {
    await acceptQuest(quest.id);
    setAccepted(quest);
    setTimeout(() => setAccepted(null), 5000);
  };

  const handleSuggestSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newSuggestion: Quest = {
      id: `q-suggest-${Math.random().toString(36).substr(2, 9)}`,
      title: suggestTitle,
      category: suggestCategory,
      city: suggestCity,
      area: suggestArea || 'General',
      timeEstimate: suggestTime || '1-2 hrs',
      budgetPkr: suggestBudget || 'Rs. 200',
      difficulty: suggestDifficulty as any,
      description: suggestDesc,
      xp: suggestDifficulty * 40, // Base XP off difficulty (e.g. 1 = 40, 5 = 200)
    };

    // Load suggested quests list
    const stored = localStorage.getItem('xp_hunt_suggested_quests');
    const list = stored ? JSON.parse(stored) : [];
    list.push(newSuggestion);
    localStorage.setItem('xp_hunt_suggested_quests', JSON.stringify(list));

    // Clear form
    setSuggestTitle('');
    setSuggestArea('');
    setSuggestTime('');
    setSuggestBudget('');
    setSuggestDifficulty(3);
    setSuggestDesc('');
    setFeedbackMsg('🎉 Side Quest suggestion sent to the Admin Review pipeline!');
    
    setTimeout(() => {
      setFeedbackMsg('');
      setShowSuggestForm(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-sky">
      <Navbar />

      <main className="flex-1 bg-cloud px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
          <Sidebar />

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <h1 className="font-pixel text-base text-ink">Explore Quests</h1>

              {user ? (
                <PixelButton
                  tone="lavender"
                  onClick={() => setShowSuggestForm(!showSuggestForm)}
                >
                  {showSuggestForm ? 'Close Form' : '➕ Suggest Quest'}
                </PixelButton>
              ) : isGuest ? (
                <span className="font-body text-xs text-ink/50 bg-lavender/10 px-3 py-2 pixel-border">
                  🔒 Log in to suggest side quests
                </span>
              ) : null}
            </div>

            {/* Suggest Quest Form Panel */}
            {showSuggestForm && (
              <div className="pixel-border bg-white p-5 mb-6">
                <h3 className="font-pixel text-xs text-ink mb-2">💡 Suggest a Side Quest</h3>
                <p className="font-body text-xs text-ink/65 mb-4">
                  Add local sights, street food challenges, or hikes. Suggestions are sent to the admin validation pipeline.
                </p>

                {feedbackMsg ? (
                  <div className="pixel-border bg-leaf/25 text-ink font-body font-bold text-xs p-3">
                    {feedbackMsg}
                  </div>
                ) : (
                  <form onSubmit={handleSuggestSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="font-body font-bold text-xs text-ink">
                      Quest Title
                      <input
                        type="text"
                        value={suggestTitle}
                        onChange={(e) => setSuggestTitle(e.target.value)}
                        placeholder="e.g. Try Kheer in old bazaar"
                        required
                        className="pixel-border w-full mt-1.5 px-3 py-1.5 font-body text-xs bg-cloud"
                      />
                    </label>

                    <label className="font-body font-bold text-xs text-ink">
                      Domain / Category
                      <select
                        value={suggestCategory}
                        onChange={(e) => setSuggestCategory(e.target.value as QuestCategory)}
                        className="pixel-border w-full mt-1.5 px-3 py-1.5 font-body text-xs bg-cloud"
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
                      <select
                        value={suggestCity}
                        onChange={(e) => setSuggestCity(e.target.value)}
                        className="pixel-border w-full mt-1.5 px-3 py-1.5 font-body text-xs bg-cloud"
                      >
                        <option value="Lahore">Lahore</option>
                        <option value="Karachi">Karachi</option>
                        <option value="Islamabad">Islamabad</option>
                        <option value="Peshawar">Peshawar</option>
                        <option value="Quetta">Quetta</option>
                      </select>
                    </label>

                    <label className="font-body font-bold text-xs text-ink">
                      Specific Area / Landmark
                      <input
                        type="text"
                        value={suggestArea}
                        onChange={(e) => setSuggestArea(e.target.value)}
                        placeholder="e.g. Anarkali, Saddar"
                        required
                        className="pixel-border w-full mt-1.5 px-3 py-1.5 font-body text-xs bg-cloud"
                      />
                    </label>

                    <label className="font-body font-bold text-xs text-ink">
                      Estimated Duration (e.g. 2 hrs)
                      <input
                        type="text"
                        value={suggestTime}
                        onChange={(e) => setSuggestTime(e.target.value)}
                        placeholder="e.g. 1-2 hrs"
                        required
                        className="pixel-border w-full mt-1.5 px-3 py-1.5 font-body text-xs bg-cloud"
                      />
                    </label>

                    <label className="font-body font-bold text-xs text-ink">
                      Cost Estimation (e.g. Rs. 200)
                      <input
                        type="text"
                        value={suggestBudget}
                        onChange={(e) => setSuggestBudget(e.target.value)}
                        placeholder="e.g. Free or Rs. 150"
                        required
                        className="pixel-border w-full mt-1.5 px-3 py-1.5 font-body text-xs bg-cloud"
                      />
                    </label>

                    <label className="font-body font-bold text-xs text-ink">
                      Difficulty Level (1 - Easy, 5 - Challenging)
                      <select
                        value={suggestDifficulty}
                        onChange={(e) => setSuggestDifficulty(Number(e.target.value))}
                        className="pixel-border w-full mt-1.5 px-3 py-1.5 font-body text-xs bg-cloud"
                      >
                        <option value="1">★☆☆☆☆ Easy</option>
                        <option value="2">★★☆☆☆ Casual</option>
                        <option value="3">★★★☆☆ Medium</option>
                        <option value="4">★★★★☆ Hard</option>
                        <option value="5">★★★★★ Expert</option>
                      </select>
                    </label>

                    <span className="hidden sm:block" />

                    <label className="font-body font-bold text-xs text-ink sm:col-span-2">
                      Description / Guidelines
                      <textarea
                        value={suggestDesc}
                        onChange={(e) => setSuggestDesc(e.target.value)}
                        placeholder="Detail exactly what the player needs to perform and what photo is required as verification."
                        required
                        rows={3}
                        className="pixel-border w-full mt-1.5 px-3 py-1.5 font-body text-xs bg-cloud resize-none"
                      />
                    </label>

                    <div className="sm:col-span-2 mt-2">
                      <PixelButton type="submit" tone="blossom">
                        SUBMIT FOR REVIEW
                      </PixelButton>
                    </div>
                  </form>
                )}
              </div>
            )}

            {accepted && (
              <div className="pixel-border bg-leaf/40 px-4 py-3 mb-5 font-body font-bold text-sm text-ink">
                Quest accepted: <span className="underline">{accepted.title}</span>. Go do it, then upload proof on the <span className="underline">Submit Proof</span> panel!
              </div>
            )}

            <QuestGrid onAccept={handleQuestAccept} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
