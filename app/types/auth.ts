import type { Psychologist } from './psychologist';

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
  };
}
export interface RegistrationValues {
  name: string;
  email: string;
  password: string;
}
export interface LoginValues {
  email: string;
  password: string;
}
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  favorites: Psychologist[];
}
export interface CheckSessionResponse {
  isSessionActive: boolean;
}
