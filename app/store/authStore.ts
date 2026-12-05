import { create } from 'zustand';
import type { UserProfile } from '../types/auth';
export interface AuthState {
  user: UserProfile | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  setUser: (user: UserProfile) => void;
  clearUser: () => void;
  finishLoading: () => void;
}
export const useAuthStore = create<AuthState>()(set => ({
  user: null,
  isLoggedIn: false,
  isLoading: true,
  setUser: newUser => set({ user: newUser, isLoggedIn: true }),
  clearUser: () => set({ user: null, isLoggedIn: false }),
  finishLoading: () => set({ isLoading: false }),
}));
