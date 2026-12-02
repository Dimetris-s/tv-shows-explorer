import { Film } from 'lucide-react';

import { Badge } from '@/components/Badge';
import { Typography } from '@/components/Typography';

import { FavoriteStar } from '../components/FavoriteStar';
import type { TicketCardProps } from './TicketCard.types';
import { useTicketCardPresenter } from './logic/useTicketCardPresenter';

export const TicketCard = (props: TicketCardProps) => {
  const { show, name, overline, meta, genres, posterUrl, rating, hasRating, isRunning } =
    useTicketCardPresenter(props);

  return (
    <article className="flex h-57 overflow-hidden rounded-lg border border-border bg-card">
      <div className="hidden w-38 flex-none items-center justify-center bg-secondary sm:flex">
        {posterUrl ? (
          <img src={posterUrl} alt={name} loading="lazy" className="size-full object-cover" />
        ) : (
          <Film aria-hidden="true" className="size-7 text-primary" />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 px-5.5 py-5">
        <Typography variant="overline" tone="muted" className="tracking-[0.08em]">
          {overline}
        </Typography>
        <Typography variant="h2" as="h3" className="line-clamp-2 leading-tight">
          {name}
        </Typography>
        <Typography variant="small" tone="muted">
          {meta}
        </Typography>
        <Typography variant="small" tone="subtle" className="line-clamp-2">
          {genres.map((genre) => (
            <span key={genre.name}>
              {genre.separator}
              <span className={genre.isHighlighted ? 'text-primary' : undefined}>{genre.name}</span>
            </span>
          ))}
        </Typography>
        {isRunning && (
          <Badge variant="soft" className="mt-auto self-start">
            В эфире
          </Badge>
        )}
      </div>
      <div className="relative flex w-29 flex-none flex-col items-center justify-between border-l-2 border-dashed border-border-strong pt-5 pb-3.5">
        <div
          aria-hidden="true"
          className="absolute -top-3 -left-px size-6 -translate-x-1/2 rounded-full bg-background"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-3 -left-px size-6 -translate-x-1/2 rounded-full bg-background"
        />
        <div className="flex flex-col items-center gap-1">
          <Typography variant="overline" tone="muted" className="uppercase">
            Рейтинг
          </Typography>
          <Typography variant="h1" as="span" tone={hasRating ? 'primary' : 'muted'}>
            {rating}
          </Typography>
        </div>
        <FavoriteStar show={show} placement="inline" />
      </div>
    </article>
  );
};
