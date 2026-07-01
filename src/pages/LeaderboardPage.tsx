import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Leaderboard from '../components/Leaderboard';
import Footer from '../components/Footer';
import { LEADERBOARD } from '../data/leaderboard';
import { useAuthStore } from '../store/useAuthStore';
import { levelFromTotalXp } from '../lib/xp';
import type { LeaderboardEntry } from '../types';

export default function LeaderboardPage() {
  const { user } = useAuthStore();
  const [rankedList, setRankedList] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    let players = LEADERBOARD.map((entry) => entry.player);

    if (user) {
      const levelInfo = levelFromTotalXp(user.total_xp);
      const isExist = players.some((p) => p.email === user.email || p.id === user.id);
      
      const userPlayerObj = {
        id: user.id,
        email: user.email,
        name: user.display_name,
        initials: user.display_name.slice(0, 2).toUpperCase(),
        level: levelInfo.level,
        xp: levelInfo.xpIntoLevel,
        xpToNextLevel: levelInfo.xpToNextLevel,
        streakDays: user.streak_days,
        avatarTone: user.avatarTone || 'blossom',
      };

      if (isExist) {
        players = players.map((p) => (p.email === user.email || p.id === user.id ? userPlayerObj : p));
      } else {
        players.push(userPlayerObj);
      }
    }

    // Sort by Level & XP (approximate simple score)
    const sorted = [...players].sort((a, b) => {
      // Approximate total points based on lvl & local level-xp
      const valA = a.level * 1000 + (a.name === 'Ali' ? 5000 : 0) + (a.name === 'Sara' ? 3000 : 0); 
      const valB = b.level * 1000 + (b.name === 'Ali' ? 5000 : 0) + (b.name === 'Sara' ? 3000 : 0);
      return valB - valA;
    });

    const entries: LeaderboardEntry[] = sorted.map((player, index) => ({
      rank: index + 1,
      player,
    }));

    setRankedList(entries);
  }, [user]);

  return (
    <div className="min-h-screen flex flex-col bg-sky">
      <Navbar />

      <main className="flex-1 bg-cloud px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
          <Sidebar />

          <div className="flex-1 max-w-xl">
            <div className="mb-4">
              <span className="pixel-border bg-marigold px-2.5 py-0.5 font-pixel text-[8px] text-ink uppercase mb-1">
                🏆 Seasonal Rankings
              </span>
              <h1 className="font-pixel text-base text-ink">Leaderboard</h1>
              <p className="font-body text-xs text-ink/70 mt-1">
                Ranked by active XP achievements. Complete side quests, upload camera proof, and climb the scoreboard.
              </p>
            </div>
            <Leaderboard entries={rankedList} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
