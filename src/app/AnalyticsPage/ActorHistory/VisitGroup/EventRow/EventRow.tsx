import { Badge } from '@/components/Badge';
import { Typography } from '@/components/Typography';

import type { EventRowProps } from './EventRow.types';
import { useEventRowPresenter } from './logic/useEventRowPresenter';

export const EventRow = (props: EventRowProps) => {
  const { time, Icon, tone, isFilled, text, detail, isBeforeLogin } = useEventRowPresenter(props);

  return (
    <li
      data-before-login={isBeforeLogin}
      className="grid grid-cols-[64px_32px_minmax(0,1fr)] gap-x-3 data-[before-login=true]:opacity-55"
    >
      <Typography as="span" variant="small" tone="muted" className="pt-1.5 tabular-nums">
        <time>{time}</time>
      </Typography>
      <div className="relative flex justify-center">
        <div className="absolute inset-y-0 w-px bg-border" />
        <div
          data-tone={tone}
          data-filled={isFilled}
          className="relative flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground data-[filled=true]:[&_svg]:fill-current data-[tone=danger]:text-destructive data-[tone=primary]:text-primary"
        >
          <Icon aria-hidden="true" className="size-4" />
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-0.5 pt-1.5 pb-4.5">
        <div className="flex flex-wrap items-center gap-2">
          <Typography as="span">{text}</Typography>
          {isBeforeLogin && <Badge variant="secondary">до входа</Badge>}
        </div>
        {detail && (
          <Typography as="span" variant="small" tone="muted">
            {detail}
          </Typography>
        )}
      </div>
    </li>
  );
};
