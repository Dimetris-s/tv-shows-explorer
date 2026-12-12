import { formatGenres } from '../../utils/formatGenres';
import { formatMeta } from '../../utils/formatMeta';
import type { TicketCardProps } from '../TicketCard.types';
import { formatRating } from './utils/formatRating';
import { formatTicketOverline } from './utils/formatTicketOverline';

export const useTicketCardPresenter = ({ show, highlightedGenre }: TicketCardProps) => ({
  show,
  name: show.name,
  overline: formatTicketOverline(show),
  meta: formatMeta(show).join(' · '),
  genres: formatGenres(show, highlightedGenre, ' · '),
  posterUrl: show.posterUrl,
  rating: formatRating(show.rating),
  hasRating: show.rating !== null,
  isRunning: show.isRunning,
});
