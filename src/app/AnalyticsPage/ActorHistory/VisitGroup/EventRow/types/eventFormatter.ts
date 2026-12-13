import type { AnalyticsEventName, AnalyticsEventProps } from '@tv/server/contract';
import type { LucideIcon } from 'lucide-react';

export type EventTone = 'muted' | 'primary' | 'danger';

export type EventDescription = { text: string; detail: string };

export type EventFormatter<Name extends AnalyticsEventName> = {
  icon: LucideIcon;
  tone: EventTone;
  isFilled?: boolean;
  describe: (props: AnalyticsEventProps[Name]) => EventDescription;
};

export type EventFormatters = { [Name in AnalyticsEventName]: EventFormatter<Name> };
