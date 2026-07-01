import { useNavigate } from 'react-router-dom';
import { PixelIcon } from '../assets/pixel-art/PixelIcons';
import { CATEGORY_META } from '../types';
import type { Quest } from '../types';
import { difficultyStars } from '../lib/xp';
import PixelButton from './PixelButton';
import { useAuthStore } from '../store/useAuthStore';

const TONE_BG: Record<string, string> = {
  sky: 'bg-sky',
  leaf: 'bg-leaf',
  blossom: 'bg-blossom',
  lavender: 'bg-lavender',
  marigold: 'bg-marigold',
};

export default function QuestCard({ quest, onAccept }: { quest: Quest; onAccept?: (q: Quest) => void }) {
  const meta = CATEGORY_META[quest.category];
  const stars = difficultyStars(quest.difficulty);
  const { activeQuests, isGuest, user } = useAuthStore();
  const navigate = useNavigate();

  const status = activeQuests[quest.id];

  const handleAction = () => {
    if (!user && !isGuest) {
      alert('Please sign in or continue as guest to interact with quests.');
      return;
    }
    if (isGuest) {
      alert('Guests can only browse quests. Create a character profile to accept and complete quests!');
      return;
    }

    if (status === 'accepted') {
      // Direct user to submit page for proof upload
      navigate('/submit');
    } else if (!status || status === 'rejected') {
      onAccept?.(quest);
    }
  };

  let btnLabel = 'Accept';
  let btnTone: 'blossom' | 'cloud' | 'lavender' | 'leaf' | 'marigold' = 'blossom';
  let isDisabled = false;

  if (user) {
    if (status === 'accepted') {
      btnLabel = 'Upload Proof';
      btnTone = 'lavender';
    } else if (status === 'verifying') {
      btnLabel = 'Verifying...';
      btnTone = 'marigold';
      isDisabled = true;
    } else if (status === 'verified') {
      btnLabel = 'Completed';
      btnTone = 'leaf';
      isDisabled = true;
    } else if (status === 'rejected') {
      btnLabel = 'Retry';
      btnTone = 'blossom';
    }
  }

  return (
    <div className="pixel-border bg-cloud flex flex-col">
      <div className={`flex items-center gap-3 p-4 ${TONE_BG[meta.tone]} border-b-3 border-ink`} style={{ borderBottomWidth: 3 }}>
        <div className="pixel-border bg-cloud p-1.5 shrink-0">
          <PixelIcon name={meta.icon} size={28} />
        </div>
        <div>
          <p className="font-body font-extrabold text-ink leading-tight">{quest.title}</p>
          <p className="font-body text-xs text-ink/70 mt-0.5">
            {quest.area}, {quest.city}
          </p>
        </div>
      </div>

      <div className="p-4 flex-1">
        <p className="font-body text-sm text-ink/80 leading-snug">{quest.description}</p>
        <div className="mt-3 flex items-center gap-4 font-body text-xs font-bold text-ink/70">
          <span>🕒 {quest.timeEstimate}</span>
          <span>💰 {quest.budgetPkr}</span>
        </div>
        <div className="mt-2 font-pixel text-[10px] text-marigold-deep" aria-label={`Difficulty ${quest.difficulty} of 5`}>
          {'\u2605'.repeat(stars.filled)}
          <span className="text-ink/20">{'\u2605'.repeat(stars.empty)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 pt-0">
        <span className="pixel-border bg-marigold px-2.5 py-1 font-pixel text-[9px] text-ink">
          +{quest.xp} XP
        </span>
        <PixelButton tone={btnTone} onClick={handleAction} disabled={isDisabled}>
          {btnLabel}
        </PixelButton>
      </div>
    </div>
  );
}
