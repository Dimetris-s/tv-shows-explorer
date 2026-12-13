import { Button } from '@/components/Button';
import { Typography } from '@/components/Typography';

import type { HistorySummaryProps } from './HistorySummary.types';
import { useHistorySummaryPresenter } from './logic/useHistorySummaryPresenter';

export const HistorySummary = (props: HistorySummaryProps) => {
  const { kindLabel, title, linkedEmail, tiles, handleOpenUser } =
    useHistorySummaryPresenter(props);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Typography variant="overline" tone="muted">
          {kindLabel}
        </Typography>
        <Typography variant="h2" className="break-all">
          {title}
        </Typography>
      </div>
      {linkedEmail && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md bg-primary-soft px-4 py-3">
          <Typography variant="small" className="text-foreground">
            Из этого браузера позже вошли как <b>{linkedEmail}</b>. Его события до входа видны и в
            истории пользователя.
          </Typography>
          <Button variant="ghost" size="sm" className="text-primary" onClick={handleOpenUser}>
            Открыть пользователя →
          </Button>
        </div>
      )}
      <dl className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="flex flex-col gap-1 rounded-lg border border-border bg-card px-4 py-3.5"
          >
            <dt>
              <Typography as="span" variant="overline" tone="muted">
                {tile.label}
              </Typography>
            </dt>
            <dd>
              <Typography as="span" variant="h2">
                {tile.value}
              </Typography>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
