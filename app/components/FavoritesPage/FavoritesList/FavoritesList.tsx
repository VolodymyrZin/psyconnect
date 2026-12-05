import PsychologistCard from '../../PsychologistsPage/PsychologistsList/PsychologistCard/PsychologistCard';
import css from './FavoritesList.module.css';
import type { Psychologist } from '@/app/types/psychologist';
export interface FavoritesListProps {
  favoritePsychologists: Psychologist[];
  onRemoveFavorite: (id: string) => void;
}
export default function FavoritesList({
  favoritePsychologists,
  onRemoveFavorite,
}: FavoritesListProps) {
  return (
    <ul className={`container ${css.favoritesList}`}>
      {favoritePsychologists.map(favoritePsychologist => (
        <PsychologistCard
          key={favoritePsychologist._id}
          psychologist={favoritePsychologist}
          onRemoveFavorite={onRemoveFavorite}
        />
      ))}
    </ul>
  );
}
