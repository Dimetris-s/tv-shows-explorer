import { CircleAlert } from 'lucide-react';

import { Typography } from '@/components/Typography';

import { ActorRow } from './ActorRow';
import type { ActorSidebarProps } from './ActorSidebar.types';
import { useActorSidebarPresenter } from './logic/useActorSidebarPresenter';

export const ActorSidebar = (props: ActorSidebarProps) => {
  const {
    users,
    anonymous,
    isUsersEmpty,
    isAnonymousEmpty,
    usersTitle,
    anonymousTitle,
    rejectedCount,
    isRejectedSelected,
    handleSelect,
    handleRejectedSelect,
  } = useActorSidebarPresenter(props);

  return (
    <nav
      aria-label="Кто совершал действия"
      className="flex max-w-[340px] flex-[1_1_300px] flex-col gap-5 rounded-lg border border-border bg-card p-4"
    >
      <button
        type="button"
        aria-pressed={isRejectedSelected}
        onClick={handleRejectedSelect}
        className="flex min-h-11 items-center gap-2.5 rounded-md p-2.5 text-left hover:bg-skeleton aria-pressed:bg-secondary"
      >
        <CircleAlert aria-hidden="true" className="size-4.5 text-destructive" />
        <Typography as="span" variant="small" className="flex-1 font-medium text-foreground">
          Отклонённые события
        </Typography>
        <Typography as="span" variant="small" tone="danger" className="font-semibold">
          {rejectedCount}
        </Typography>
      </button>
      <div className="flex flex-col gap-1">
        <Typography variant="overline" tone="muted" className="px-2.5 pb-1.5">
          {usersTitle}
        </Typography>
        {isUsersEmpty && (
          <Typography variant="small" tone="muted" className="px-2.5">
            Никто ещё не входил
          </Typography>
        )}
        {users.map(({ actor, isSelected }) => (
          <ActorRow
            key={actor.actorId}
            actor={actor}
            isSelected={isSelected}
            onSelect={handleSelect(actor.actorId)}
          />
        ))}
      </div>
      <div className="flex flex-col gap-1">
        <Typography variant="overline" tone="muted" className="px-2.5 pb-1.5">
          {anonymousTitle}
        </Typography>
        {isAnonymousEmpty && (
          <Typography variant="small" tone="muted" className="px-2.5">
            Никто ещё не заходил
          </Typography>
        )}
        {anonymous.map(({ actor, isSelected }) => (
          <ActorRow
            key={actor.actorId}
            actor={actor}
            isSelected={isSelected}
            onSelect={handleSelect(actor.actorId)}
          />
        ))}
      </div>
    </nav>
  );
};
