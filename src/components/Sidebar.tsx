import { NavLink } from 'react-router-dom';
import { PixelIcon } from '../assets/pixel-art/PixelIcons';
import type { PixelIconName } from '../assets/pixel-art/PixelIcons';
import { useAuthStore } from '../store/useAuthStore';
import { levelFromTotalXp } from '../lib/xp';

export default function Sidebar() {
  const { user, isGuest } = useAuthStore();

  const NAV_ITEMS: { to: string; label: string; icon: PixelIconName }[] = [
    { to: '/explore', label: 'Quests', icon: 'mountain' },
    { to: '/recommender', label: 'Recommender', icon: 'rosette' },
    { to: '/leaderboard', label: 'Leaderboard', icon: 'trophy' },
  ];

  // If logged in, we add submission tab
  if (user || isGuest) {
    NAV_ITEMS.push({ to: '/submit', label: 'Submit Proof', icon: 'camera' });
  }

  // Calculate dynamic level via xp curve helper
  let level = 1;
  let currentXp = 0;
  let xpToNext = 100;
  let progressPct = 0;
  let initials = 'G';
  let name = 'GUEST PLAYER';
  let streak = 0;
  let tone: 'sky' | 'leaf' | 'blossom' | 'lavender' | 'marigold' = 'sky';

  if (user) {
    const levelInfo = levelFromTotalXp(user.total_xp);
    level = levelInfo.level;
    currentXp = levelInfo.xpIntoLevel;
    xpToNext = levelInfo.xpToNextLevel;
    progressPct = Math.round((currentXp / xpToNext) * 100);
    initials = user.display_name.slice(0, 2).toUpperCase();
    name = user.display_name.toUpperCase();
    streak = user.streak_days;
    tone = user.avatarTone || 'blossom';
  }

  const bgToneClass: Record<string, string> = {
    sky: 'bg-sky',
    leaf: 'bg-leaf',
    blossom: 'bg-blossom',
    lavender: 'bg-lavender',
    marigold: 'bg-marigold',
  };

  return (
    <aside className="pixel-border bg-cloud p-4 w-full md:w-56 shrink-0 flex flex-col gap-5">
      {(user || isGuest) ? (
        <div>
          <div className="flex items-center gap-2">
            <div className={`pixel-border ${bgToneClass[tone]} w-9 h-9 flex items-center justify-center font-pixel text-[10px] text-ink shrink-0`}>
              {initials}
            </div>
            <div>
              <p className="font-pixel text-[10px] text-ink leading-tight truncate max-w-[120px]">{name}</p>
              <p className="font-body text-[11px] font-bold text-ink/60">LVL {level}</p>
            </div>
          </div>

          {!isGuest && (
            <div className="mt-3">
              <div className="pixel-border bg-cloud-deep h-3 overflow-hidden" aria-hidden="true">
                <div className="h-full bg-leaf" style={{ width: `${progressPct}%` }} />
              </div>
              <p className="font-body text-[10px] font-bold text-ink/60 mt-1">
                {currentXp} / {xpToNext} XP
              </p>
            </div>
          )}

          {isGuest && (
            <div className="mt-3 text-[10px] font-bold text-ink/50 bg-lavender/25 p-2 pixel-border">
              🔒 Guest mode. Sign in to track XP & level up!
            </div>
          )}
        </div>
      ) : (
        <div className="text-[10px] font-pixel text-ink/65 leading-relaxed bg-white p-3 pixel-border text-center">
          WELCOME TO
          <br />
          <span className="text-blossom-deep font-bold">XP HUNT</span>
          <br />
          <span className="text-[7.5px] mt-2 block text-ink/50">Log in or select guest mode to get started!</span>
        </div>
      )}

      {(user || isGuest) && (
        <div className="flex items-center gap-2 pixel-border bg-marigold/30 px-2.5 py-2">
          <PixelIcon name="crescent-moon" size={20} />
          <span className="font-body text-xs font-extrabold text-ink">
            {streak}-day streak
          </span>
        </div>
      )}

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-2.5 py-2 font-body font-bold text-sm text-ink rounded-pixel ${
                isActive ? 'bg-lavender' : 'hover:bg-cloud-deep'
              }`
            }
          >
            <PixelIcon name={item.icon} size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
