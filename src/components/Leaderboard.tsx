import { PixelIcon } from '../assets/pixel-art/PixelIcons';
import type { LeaderboardEntry } from '../types';

const RANK_TONE: Record<number, string> = {
  1: 'text-marigold-deep',
  2: 'text-ink/50',
  3: 'text-[#A8702F]',
};

const AVATAR_BG: Record<string, string> = {
  sky: 'bg-sky',
  leaf: 'bg-leaf',
  blossom: 'bg-blossom',
  lavender: 'bg-lavender',
  marigold: 'bg-marigold',
};

export default function Leaderboard({ entries }: { entries: LeaderboardEntry[] }) {
  return (
    <div className="grid gap-3">
      {entries.map(({ rank, player }) => (
        <div key={player.id} className="pixel-border bg-cloud flex items-center gap-3 p-3">
          <span className={`font-pixel text-sm w-6 text-center ${RANK_TONE[rank] ?? 'text-ink'}`}>
            {rank}
          </span>
          <div
            className={`pixel-border w-9 h-9 flex items-center justify-center font-pixel text-[10px] text-ink shrink-0 ${AVATAR_BG[player.avatarTone]}`}
          >
            {player.initials}
          </div>
          <div className="flex-1">
            <p className="font-body font-extrabold text-sm text-ink">{player.name}</p>
            <p className="font-pixel text-[7px] text-blossom-deep mt-0.5">LVL {player.level}</p>
          </div>
          {rank <= 3 && <PixelIcon name="trophy" size={22} />}
        </div>
      ))}
    </div>
  );
}
