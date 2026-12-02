import { Typography } from '@/components/Typography';

import { FavoriteStar } from '../components/FavoriteStar';
import type { ClassicCardProps } from './ClassicCard.types';
import { ShowPoster } from './ShowPoster';
import { useClassicCardPresenter } from './logic/useClassicCardPresenter';

export const ClassicCard = (props: ClassicCardProps) => {
  const { show, name, overline, summary, metaPrefix, genres, poster } =
    useClassicCardPresenter(props);

  return (
    <article className="flex flex-col gap-2.5">
      <div className="relative">
        <ShowPoster {...poster} />
        <FavoriteStar show={show} />
      </div>
      <Typography variant="overline" tone="muted" className="tracking-[0.08em]">
        {overline}
      </Typography>
      <Typography variant="title">{name}</Typography>
      <Typography variant="small" tone="muted">
        {metaPrefix}
        {genres.map((genre) => (
          <span key={genre.name}>
            {genre.separator}
            <span className={genre.isHighlighted ? 'text-primary' : undefined}>{genre.name}</span>
          </span>
        ))}
      </Typography>
      <Typography variant="small" tone="subtle" className="line-clamp-3 text-sm">
        {summary}
      </Typography>
    </article>
  );
};
