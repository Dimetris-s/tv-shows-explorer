import type { RejectedEvent } from '#contract/index.ts';
import { rejectedEvents } from '#stores/rejectedEvents.ts';

export const listRejectedEvents = (): RejectedEvent[] => rejectedEvents.list.toReversed();
