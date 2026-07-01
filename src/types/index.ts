import type { PixelIconName } from '../assets/pixel-art/PixelIcons';

export type QuestCategory =
  | 'food'
  | 'adventure'
  | 'culture'
  | 'photography'
  | 'skill'
  | 'community';

export const CATEGORY_META: Record<
  QuestCategory,
  { label: string; icon: PixelIconName; tone: 'sky' | 'leaf' | 'blossom' | 'lavender' | 'marigold' }
> = {
  food: { label: 'Food', icon: 'chai-cup', tone: 'marigold' },
  adventure: { label: 'Adventure', icon: 'mountain', tone: 'leaf' },
  culture: { label: 'Culture', icon: 'minar-e-pakistan', tone: 'lavender' },
  photography: { label: 'Photography', icon: 'camera', tone: 'sky' },
  skill: { label: 'Skill', icon: 'rosette', tone: 'blossom' },
  community: { label: 'Community', icon: 'rosette', tone: 'blossom' },
};

export interface Quest {
  id: string;
  title: string;
  city: string;
  area: string;
  category: QuestCategory;
  description: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  xp: number;
  timeEstimate: string;
  budgetPkr: string;
}

export type QuestStatus = 'available' | 'accepted' | 'submitted' | 'verifying' | 'verified';

export interface Player {
  id: string;
  name: string;
  initials: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streakDays: number;
  avatarTone: 'sky' | 'leaf' | 'blossom' | 'lavender' | 'marigold';
  email?: string;
}

export interface LeaderboardEntry {
  rank: number;
  player: Player;
}
