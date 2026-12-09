'use client';
import { useEffect, useState } from 'react';
import EmptyStateFavorites from '../components/FavoritesPage/EmptyStateFavorites/EmptyStateFavorites';
import FavoritesList from '../components/FavoritesPage/FavoritesList/FavoritesList';
import FavoritesPageTitle from '../components/FavoritesPage/FavoritesPageTitle/FavoritesPageTitle';
import type { Psychologist } from '../types/psychologist';
import { getFavorites } from '../lib/api/favorites';
import Loader from '../components/common/Loader/Loader';
import css from './page.module.css';

export default function FavoritesPage() {
  const [favoritePsychologists, setFavoritePsychologists] = useState<
    Psychologist[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const favoritePsychologists = await getFavorites();
        setFavoritePsychologists(favoritePsychologists);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFavorites();
  }, []);
  const handleRemoveFavorite = (id: string) => {
    setFavoritePsychologists(
      favoritePsychologists.filter(
        favoritePsychologist => favoritePsychologist._id !== id
      )
    );
  };
  return (
    <main className={css.favoritesPage}>
      <div className="container">
        {!isLoading && favoritePsychologists.length > 0 && (
          <>
            <FavoritesPageTitle />
            <FavoritesList
              favoritePsychologists={favoritePsychologists}
              onRemoveFavorite={handleRemoveFavorite}
            />
          </>
        )}
        {!isLoading && favoritePsychologists.length === 0 && (
          <EmptyStateFavorites />
        )}
        {isLoading && <Loader />}
      </div>
    </main>
  );
}
