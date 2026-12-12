import { formatGenres } from '../../utils/formatGenres';
import { formatOverline } from '../../utils/formatOverline';
import type { ClassicCardProps } from '../ClassicCard.types';
import { formatMetaPrefix } from './utils/formatMetaPrefix';
import { formatPosterCaption } from './utils/formatPosterCaption';

export const useClassicCardPresenter = ({ show, highlightedGenre }: ClassicCardProps) => ({
  show,
  name: show.name,
  overline: formatOverline(show),
  summary: show.summary,
  metaPrefix: formatMetaPrefix(show),
  genres: formatGenres(show, highlightedGenre, ', '),
  poster: {
    imageUrl: show.posterUrl,
    title: show.name,
    caption: formatPosterCaption(show),
    rating: show.rating,
    isRunning: show.isRunning,
  },
});
