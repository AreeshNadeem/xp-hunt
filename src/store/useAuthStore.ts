import { create } from 'zustand';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface UserProfile {
  id: string;
  email: string;
  display_name: string;
  city: string;
  total_xp: number;
  streak_days: number;
  is_admin: boolean;
  avatarTone: 'sky' | 'leaf' | 'blossom' | 'lavender' | 'marigold';
}

interface AuthState {
  user: UserProfile | null;
  isGuest: boolean;
  isInitialized: boolean;
  activeQuests: Record<string, 'accepted' | 'submitted' | 'verifying' | 'verified' | 'rejected'>; // questId -> status
  init: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, displayName: string, city: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  enterAsGuest: () => void;
  acceptQuest: (questId: string) => Promise<void>;
  addXp: (amount: number) => Promise<void>;
  completeQuest: (questId: string, status: 'verified' | 'rejected', xpAwarded: number) => Promise<void>;
}

// Fallback Mock profile
const MOCK_PROFILE: UserProfile = {
  id: 'p-areesh',
  email: 'areesh@xphunt.pk',
  display_name: 'Areesh',
  city: 'Lahore',
  total_xp: 470,
  streak_days: 4,
  is_admin: true, // Allow admin panel access for the demo user
  avatarTone: 'blossom',
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isGuest: false,
  isInitialized: false,
  activeQuests: {},

  init: async () => {
    if (get().isInitialized) return;

    if (isSupabaseConfigured) {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          // Fetch from `users` table
          const { data: profile } = await supabase
            .from('users')
            .select('*')
            .eq('auth_user_id', session.user.id)
            .single();

          if (profile) {
            // Determine if admin
            const is_admin = session.user.email === 'admin@xphunt.pk' || !!profile.is_admin;
            set({
              user: {
                id: profile.id,
                email: session.user.email || '',
                display_name: profile.display_name,
                city: profile.city || 'Lahore',
                total_xp: profile.total_xp || 0,
                streak_days: profile.streak_days || 0,
                is_admin,
                avatarTone: 'blossom',
              },
              isGuest: false,
            });
          }
        }
      } catch (err) {
        console.error('Error fetching session:', err);
      }
    } else {
      // Check local storage mock session
      const stored = localStorage.getItem('xp_hunt_user');
      const isGuestStored = localStorage.getItem('xp_hunt_guest') === 'true';
      const storedActive = localStorage.getItem('xp_hunt_active_quests');

      if (stored) {
        set({ user: JSON.parse(stored), isGuest: false });
      } else if (isGuestStored) {
        set({ user: null, isGuest: true });
      }

      if (storedActive) {
        set({ activeQuests: JSON.parse(storedActive) });
      }
    }

    set({ isInitialized: true });
  },

  signIn: async (email: string, password: string) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };

      if (data?.user) {
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('auth_user_id', data.user.id)
          .single();

        if (profile) {
          const is_admin = data.user.email === 'admin@xphunt.pk' || !!profile.is_admin;
          set({
            user: {
              id: profile.id,
              email: data.user.email || '',
              display_name: profile.display_name,
              city: profile.city || 'Lahore',
              total_xp: profile.total_xp || 0,
              streak_days: profile.streak_days || 0,
              is_admin,
              avatarTone: 'blossom',
            },
            isGuest: false,
          });
        }
      }
      return { error: null };
    } else {
      // Mock login: default to areesh if email matches admin/areesh
      let profile = { ...MOCK_PROFILE };
      if (email === 'admin@xphunt.pk') {
        profile.display_name = 'Admin';
        profile.is_admin = true;
      } else {
        profile.display_name = email.split('@')[0];
        profile.is_admin = false;
        profile.email = email;
      }
      localStorage.setItem('xp_hunt_user', JSON.stringify(profile));
      localStorage.removeItem('xp_hunt_guest');
      set({ user: profile, isGuest: false });
      return { error: null };
    }
  },

  signUp: async (email: string, password: string, displayName: string, city: string) => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) return { error: error.message };

      if (data?.user) {
        // Create profile representation in `users`
        const { error: insertError } = await supabase
          .from('users')
          .insert({
            auth_user_id: data.user.id,
            display_name: displayName,
            city: city,
            total_xp: 0,
            streak_days: 1
          });

        if (insertError) {
          console.error("Error creating users row profile:", insertError);
        }

        // Fetch back new profile details
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('auth_user_id', data.user.id)
          .single();

        if (profile) {
          const is_admin = email === 'admin@xphunt.pk';
          set({
            user: {
              id: profile.id,
              email,
              display_name: displayName,
              city,
              total_xp: 0,
              streak_days: 1,
              is_admin,
              avatarTone: 'sky',
            },
            isGuest: false,
          });
        }
      }
      return { error: null };
    } else {
      const profile: UserProfile = {
        id: `p-${Math.random().toString(36).substr(2, 9)}`,
        email,
        display_name: displayName,
        city,
        total_xp: 0,
        streak_days: 1,
        is_admin: email.includes('admin'),
        avatarTone: 'sky',
      };
      localStorage.setItem('xp_hunt_user', JSON.stringify(profile));
      localStorage.removeItem('xp_hunt_guest');
      set({ user: profile, isGuest: false });
      return { error: null };
    }
  },

  signOut: async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('xp_hunt_user');
    localStorage.removeItem('xp_hunt_guest');
    localStorage.removeItem('xp_hunt_active_quests');
    set({ user: null, isGuest: false, activeQuests: {} });
  },

  enterAsGuest: () => {
    localStorage.setItem('xp_hunt_guest', 'true');
    localStorage.removeItem('xp_hunt_user');
    set({ user: null, isGuest: true });
  },

  acceptQuest: async (questId: string) => {
    const { activeQuests, user } = get();
    if (!user) return; // Guests can't activate

    const updated = { ...activeQuests, [questId]: 'accepted' as const };
    set({ activeQuests: updated });
    localStorage.setItem('xp_hunt_active_quests', JSON.stringify(updated));

    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('quest_submissions')
          .insert({
            quest_id: questId,
            user_id: user.id,
            status: 'accepted'
          });
      } catch (err) {
        console.error('Error inserting quest submission:', err);
      }
    }
  },

  addXp: async (amount: number) => {
    const { user } = get();
    if (!user) return;

    const updatedUser = { ...user, total_xp: user.total_xp + amount };
    set({ user: updatedUser });
    localStorage.setItem('xp_hunt_user', JSON.stringify(updatedUser));

    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('users')
          .update({ total_xp: updatedUser.total_xp })
          .eq('id', user.id);
      } catch (err) {
        console.error('Error updating XP:', err);
      }
    }
  },

  completeQuest: async (questId: string, status: 'verified' | 'rejected', xpAwarded: number) => {
    const { activeQuests } = get();
    const updated = { ...activeQuests, [questId]: status };
    set({ activeQuests: updated });
    localStorage.setItem('xp_hunt_active_quests', JSON.stringify(updated));

    if (status === 'verified') {
      await get().addXp(xpAwarded);
    }
  }
}));
