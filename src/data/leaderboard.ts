import type { Player, LeaderboardEntry } from '../types';

export const CURRENT_PLAYER: Player = {
  id: 'p-areesh',
  name: 'Areesh',
  initials: 'AR',
  level: 7,
  xp: 470,
  xpToNextLevel: 700,
  streakDays: 4,
  avatarTone: 'blossom',
};

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, player: { id: 'p-ali', name: 'Ali', initials: 'AL', level: 21, xp: 0, xpToNextLevel: 0, streakDays: 12, avatarTone: 'marigold' } },
  { rank: 2, player: { id: 'p-sara', name: 'Sara', initials: 'SA', level: 18, xp: 0, xpToNextLevel: 0, streakDays: 9, avatarTone: 'sky' } },
  { rank: 3, player: { id: 'p-hassan', name: 'Hassan', initials: 'HS', level: 16, xp: 0, xpToNextLevel: 0, streakDays: 6, avatarTone: 'leaf' } },
  { rank: 4, player: { id: 'p-mahnoor', name: 'Mahnoor', initials: 'MN', level: 14, xp: 0, xpToNextLevel: 0, streakDays: 3, avatarTone: 'lavender' } },
  { rank: 5, player: { id: 'p-bilal', name: 'Bilal', initials: 'BL', level: 12, xp: 0, xpToNextLevel: 0, streakDays: 1, avatarTone: 'blossom' } },
];
