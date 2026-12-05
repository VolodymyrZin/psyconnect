import type { Psychologist } from '@/app/types/psychologist';
import { api } from './api';

export const getFavorites = async () => {
  const { data } = await api.get<Psychologist[]>('/favorites');
  return data;
};

export const addFavorite = async (id: string) => {
  const { data } = await api.post<string[]>(`/favorites/${id}`);
  return data;
};

export const removeFavorite = async (id: string) => {
  const { data } = await api.delete<string[]>(`/favorites/${id}`);
  return data;
};
