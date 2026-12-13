import { Typography } from '@/components/Typography';

import { EventRow } from './EventRow';
import type { VisitGroupProps } from './VisitGroup.types';
import { useVisitGroupPresenter } from './logic/useVisitGroupPresenter';

export const VisitGroup = (props: VisitGroupProps) => {
  const { title, meta, events } = useVisitGroupPresenter(props);

  return (
    <article className="flex flex-col gap-1">
      <header className="mb-2 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
        <Typography variant="body" as="h3" className="font-semibold">
          {title}
        </Typography>
        <Typography variant="small" tone="muted">
          {meta}
        </Typography>
      </header>
      <ol className="flex flex-col">
        {events.map((event) => (
          <EventRow key={event.id} event={event} />
        ))}
      </ol>
    </article>
  );
};
