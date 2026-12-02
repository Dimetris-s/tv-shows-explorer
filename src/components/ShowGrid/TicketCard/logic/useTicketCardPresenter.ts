import { formatGenres, formatMeta, formatYears } from '../../utils/formatShow';
import type { TicketCardProps } from '../TicketCard.types';

export const useTicketCardPresenter = ({ show, highlightedGenre }: TicketCardProps) => ({
  show,
  name: show.name,
  overline: ['Сеанс', formatYears(show)].filter(Boolean).join(' · '),
  meta: formatMeta(show).join(' · '),
  genres: formatGenres(show, highlightedGenre, ' · '),
  posterUrl: show.posterUrl,
  rating: show.rating === null ? '—' : String(show.rating),
  hasRating: show.rating !== null,
  isRunning: show.isRunning,
});
