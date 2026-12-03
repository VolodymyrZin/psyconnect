import { create } from 'zustand';
import type { UserProfile } from '../types/auth';
export interface AuthState {
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  clearUser: () => void;
}
export const useAuthStore = create<AuthState>()(set => ({
  user: null,
  setUser: newUser => set({ user: newUser }),
  clearUser: () => set({ user: null }),
}));
