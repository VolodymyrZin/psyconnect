import { create } from 'zustand';

interface FavoriteState {
  favorites: string[];
  setFavorites: (favorites: string[]) => void;
  toggleFavorite: (_id: string) => void;
  clearFavorites: () => void;
}
export const useFavoriteStore = create<FavoriteState>()(set => ({
  favorites: [],
  setFavorites: favorites => set({ favorites }),
  toggleFavorite: _id =>
    set(state =>
      state.favorites.includes(_id)
        ? {
            favorites: state.favorites.filter(favoriteId => favoriteId !== _id),
          }
        : { favorites: [...state.favorites, _id] }
    ),
  clearFavorites: () => set({ favorites: [] }),
}));
