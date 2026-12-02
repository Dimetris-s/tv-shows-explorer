import { StarIcon } from 'lucide-react';

import type { FavoriteStarProps } from './FavoriteStar.types';
import { useFavoriteStarPresenter } from './logic/useFavoriteStarPresenter';

export const FavoriteStar = (props: FavoriteStarProps) => {
  const { isVisible, isFavorite, isOverlay, label, handleToggle } = useFavoriteStarPresenter(props);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isFavorite}
      onClick={handleToggle}
      className={`group/star flex size-11 items-center justify-center rounded-full border transition-colors outline-none hover:border-primary hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 ${
        isOverlay
          ? 'absolute top-2 right-2 border-transparent bg-background/80'
          : 'border-border-strong bg-background'
      }`}
    >
      <StarIcon
        aria-hidden="true"
        className={
          isFavorite
            ? 'size-5.5 fill-primary text-primary'
            : 'size-5.5 text-foreground group-hover/star:text-primary'
        }
      />
    </button>
  );
};
