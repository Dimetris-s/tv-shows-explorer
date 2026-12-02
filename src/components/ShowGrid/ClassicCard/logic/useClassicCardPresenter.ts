import { formatGenres, formatMeta, formatOverline, formatYears } from '../../utils/formatShow';
import type { ClassicCardProps } from '../ClassicCard.types';

export const useClassicCardPresenter = ({ show, highlightedGenre }: ClassicCardProps) => {
  const meta = formatMeta(show);

  return {
    show,
    name: show.name,
    overline: formatOverline(show),
    summary: show.summary,
    metaPrefix:
      meta.length > 0 && show.genres.length > 0 ? `${meta.join(' · ')} · ` : meta.join(' · '),
    genres: formatGenres(show, highlightedGenre, ', '),
    poster: {
      imageUrl: show.posterUrl,
      title: show.name,
      caption: [formatYears(show), 'нет постера'].filter(Boolean).join(' · '),
      rating: show.rating,
      isRunning: show.isRunning,
    },
  };
};
