import { create } from 'zustand';

interface FavoriteState {
  favorites: string[];
  toggleFavorite: (_id: string) => void;
}
export const useFavoriteStore = create<FavoriteState>()(set => ({
  favorites: [],
  toggleFavorite: _id =>
    set(state =>
      state.favorites.includes(_id)
        ? {
            favorites: state.favorites.filter(favoriteId => favoriteId !== _id),
          }
        : { favorites: [...state.favorites, _id] }
    ),
}));
