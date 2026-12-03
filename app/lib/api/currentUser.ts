import type { UserProfile } from '@/app/types/auth';
import { api } from './api';

export default async function getCurrentUser() {
  const { data } = await api.get<UserProfile>('/users/current');
  return data;
}
