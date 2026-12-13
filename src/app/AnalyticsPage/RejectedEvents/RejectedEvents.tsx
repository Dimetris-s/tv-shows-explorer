import { NetworkError } from '@/components/NetworkError';
import { Skeleton } from '@/components/Skeleton';
import { Typography } from '@/components/Typography';

import type { RejectedEventsProps } from './RejectedEvents.types';
import { useRejectedEventsPresenter } from './logic/useRejectedEventsPresenter';

export const RejectedEvents = (props: RejectedEventsProps) => {
  const { items, isLoading, isError, isEmpty, errorMessage, handleRetry } =
    useRejectedEventsPresenter(props);

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Typography variant="overline" tone="muted">
          Не прошли проверку на сервере · хранятся последние 100
        </Typography>
        <Typography variant="h2">Отклонённые события</Typography>
      </div>
      {isLoading && <Skeleton className="h-40 w-full" />}
      {isError && <NetworkError message={errorMessage} onRetry={handleRetry} />}
      {isEmpty && (
        <Typography tone="muted">
          Отклонённых событий нет: всё, что приходило, прошло проверку.
        </Typography>
      )}
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.key}
            className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <code className="font-mono text-small font-semibold text-foreground">
                {item.name}
              </code>
              <Typography as="span" variant="small" tone="muted">
                {item.meta}
              </Typography>
            </div>
            <Typography variant="small" tone="danger">
              {item.reason}
            </Typography>
            <pre className="overflow-x-auto rounded-md bg-background px-3 py-2.5 font-mono text-small text-subtle">
              {item.payload}
            </pre>
          </li>
        ))}
      </ul>
    </section>
  );
};
