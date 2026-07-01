import { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import RetroTV from '../components/RetroTV';
import PixelButton from '../components/PixelButton';
import { QUESTS } from '../data/quests';
import type { Quest, QuestCategory } from '../types';
import { CATEGORY_META } from '../types';
import { useAuthStore } from '../store/useAuthStore';
import QuestCard from '../components/QuestCard';

export default function Recommender() {
  const { user, isGuest, acceptQuest, activeQuests } = useAuthStore();
  const [category, setCategory] = useState<QuestCategory | 'any'>('any');
  const [time, setTime] = useState<string>('any');
  const [budget, setBudget] = useState<string>('any');
  const [difficulty, setDifficulty] = useState<number | 'any'>('any');
  const [recommended, setRecommended] = useState<Quest[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  // Filter logic
  function handleRecommend(e: React.FormEvent) {
    e.preventDefault();
    setIsVerifying(true);
    setHasSearched(true);

    setTimeout(() => {
      // Get all custom quests from local storage (approved ones)
      const cached = localStorage.getItem('xp_hunt_custom_quests');
      const customQuests: Quest[] = cached ? JSON.parse(cached) : [];
      const allQuests = [...QUESTS, ...customQuests];

      const scored = allQuests.filter((q) => {
        // Domain Filter
        if (category !== 'any' && q.category !== category) return false;
        
        // Time Filter
        if (time !== 'any') {
          const hours = parseFloat(q.timeEstimate.replace(/[^0-9.]/g, ''));
          if (time === 'short' && hours > 1) return false;
          if (time === 'medium' && (hours <= 1 || hours > 3)) return false;
          if (time === 'long' && hours <= 3) return false;
        }

        // Budget Filter
        if (budget !== 'any') {
          const isFree = q.budgetPkr.toLowerCase().includes('rs. 0') || q.budgetPkr.toLowerCase() === 'free';
          const pkrVal = parseInt(q.budgetPkr.replace(/[^0-9]/g, '')) || 0;
          if (budget === 'free' && !isFree) return false;
          if (budget === 'cheap' && (isFree || pkrVal > 500)) return false;
          if (budget === 'moderate' && pkrVal <= 500) return false;
        }

        // Difficulty filter
        if (difficulty !== 'any' && q.difficulty !== difficulty) return false;

        return true;
      });

      // Sort by high XP or recommendations logic (mix it up)
      const recommendations = scored.sort(() => 0.5 - Math.random()).slice(0, 3);
      setRecommended(recommendations);
      setIsVerifying(false);
    }, 1200);
  }

  return (
    <div className="min-h-screen flex flex-col bg-sky">
      <Navbar />

      <main className="flex-1 bg-cloud px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
          <Sidebar />

          <div className="flex-1">
            <div className="mb-6">
              <span className="pixel-border inline-flex items-center gap-1.5 bg-lavender px-3 py-1 font-pixel text-[9px] text-ink uppercase mb-2">
                🔮 Quest Recommender
              </span>
              <h1 className="font-pixel text-base text-ink">Find Your Perfect Side Quest</h1>
              <p className="font-body text-xs text-ink/70 mt-1 max-w-lg">
                Enter your constraint parameters below, or leave them empty to let the engine recommend quests matching your profile.
              </p>
            </div>

            <div className="grid md:grid-cols-[1fr_260px] gap-8">
              <form onSubmit={handleRecommend} className="pixel-border bg-white p-5 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Category select */}
                  <label className="font-body font-bold text-sm text-ink">
                    Domain / Category
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="pixel-border w-full mt-1.5 px-3 py-2 font-body text-sm bg-cloud text-ink"
                    >
                      <option value="any">Any Domain</option>
                      {Object.keys(CATEGORY_META).map((cat) => (
                        <option key={cat} value={cat}>
                          {CATEGORY_META[cat as QuestCategory].label}
                        </option>
                      ))}
                    </select>
                  </label>

                  {/* Time Estimate */}
                  <label className="font-body font-bold text-sm text-ink">
                    Time Availability
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="pixel-border w-full mt-1.5 px-3 py-2 font-body text-sm bg-cloud text-ink"
                    >
                      <option value="any">Any Time</option>
                      <option value="short">Quick (&lt; 1 hr)</option>
                      <option value="medium">Medium (1-3 hrs)</option>
                      <option value="long">Deep Commit (3+ hrs)</option>
                    </select>
                  </label>

                  {/* Budget */}
                  <label className="font-body font-bold text-sm text-ink">
                    Budget Limit
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="pixel-border w-full mt-1.5 px-3 py-2 font-body text-sm bg-cloud text-ink"
                    >
                      <option value="any">Any Budget</option>
                      <option value="free">Free Only (Rs. 0)</option>
                      <option value="cheap">Budget Friendly (&lt; Rs. 500)</option>
                      <option value="moderate">Premium Experience (Rs. 500+)</option>
                    </select>
                  </label>

                  {/* Difficulty stars */}
                  <label className="font-body font-bold text-sm text-ink">
                    Difficulty Level
                    <select
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value === 'any' ? 'any' : Number(e.target.value))}
                      className="pixel-border w-full mt-1.5 px-3 py-2 font-body text-sm bg-cloud text-ink"
                    >
                      <option value="any">Any Difficulty</option>
                      <option value="1">★☆☆☆☆ Beginner</option>
                      <option value="2">★★☆☆☆ Casual</option>
                      <option value="3">★★★☆☆ Challenger</option>
                      <option value="4">★★★★☆ Expert</option>
                      <option value="5">★★★★★ Legend</option>
                    </select>
                  </label>
                </div>

                <div className="pt-2">
                  <PixelButton type="submit" tone="blossom" disabled={isVerifying}>
                    {isVerifying ? 'CALCULATING...' : 'GENERATE RECOMMENDATIONS'}
                  </PixelButton>
                </div>
              </form>

              {/* RETRO TV display for results state */}
              <div>
                <RetroTV>
                  {isVerifying ? (
                    <div className="text-center font-pixel text-[10px] text-cloud leading-relaxed">
                      SCANNING
                      <br />
                      MATCHES
                      <span className="blink-cursor" />
                    </div>
                  ) : !hasSearched ? (
                    <div className="text-center font-pixel text-[9px] text-cloud leading-relaxed">
                      AWAITING
                      <br />
                      CONSTRAINTS...
                    </div>
                  ) : recommended.length === 0 ? (
                    <div className="text-center font-pixel text-[9px] text-blossom leading-relaxed">
                      OUT OF RDS
                      <br />
                      NO QUESTS
                    </div>
                  ) : (
                    <div className="text-center font-pixel text-[9px] text-leaf leading-relaxed">
                      MATCHES
                      <br />
                      FOUND!
                      <p className="mt-2 text-marigold">({recommended.length}) IDEAS</p>
                    </div>
                  )}
                </RetroTV>
              </div>
            </div>

            {/* Results Grid */}
            {hasSearched && !isVerifying && (
              <div className="mt-8">
                <h2 className="font-pixel text-[11px] text-ink mb-4">Recommended for You</h2>
                {recommended.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {recommended.map((quest) => (
                      <QuestCard
                        key={quest.id}
                        quest={quest}
                        onAccept={(q) => {
                          if (!user && !isGuest) {
                            alert('Please sign in or enter as guest first!');
                            return;
                          }
                          if (isGuest) {
                            alert('Guests cannot accept quests. Please create an account or sign in!');
                            return;
                          }
                          acceptQuest(q.id);
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-sm text-ink/70">
                    No matching quests found. Try broadening your parameters!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
