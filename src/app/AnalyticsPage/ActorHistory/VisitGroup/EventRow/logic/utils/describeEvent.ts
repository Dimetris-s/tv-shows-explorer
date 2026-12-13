import type { AnalyticsEventName, AnalyticsEventProps } from '@tv/server/contract';

import type { EventFormatter } from '../../types/eventFormatter';
import { eventFormatters } from '../eventFormatters';

export const describeEvent = <Name extends AnalyticsEventName>(event: {
  name: Name;
  props: AnalyticsEventProps[Name];
}) => {
  const formatter: EventFormatter<Name> = eventFormatters[event.name];
  return { ...formatter, ...formatter.describe(event.props) };
};
