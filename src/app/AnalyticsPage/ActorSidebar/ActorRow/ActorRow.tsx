import { Typography } from '@/components/Typography';

import type { ActorRowProps } from './ActorRow.types';
import { useActorRowPresenter } from './logic/useActorRowPresenter';

export const ActorRow = (props: ActorRowProps) => {
  const { label, meta, linkedEmail, isSelected, handleClick } = useActorRowPresenter(props);

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={handleClick}
      className="flex min-h-11 w-full min-w-0 flex-col gap-0.5 rounded-md p-2.5 text-left hover:bg-skeleton aria-pressed:bg-secondary"
    >
      <Typography as="span" variant="small" className="w-full truncate font-medium text-foreground">
        {label}
      </Typography>
      <Typography as="span" variant="small" tone="muted">
        {meta}
      </Typography>
      {linkedEmail && (
        <Typography as="span" variant="small" tone="primary" className="w-full truncate">
          → вход как {linkedEmail}
        </Typography>
      )}
    </button>
  );
};
