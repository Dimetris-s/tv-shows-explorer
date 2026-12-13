import type { AnalyticsVisit, Viewport } from '@tv/server/contract';

import { formatDeviceTag } from '../../../../utils/formatDeviceTag';
import { formatEventsCount } from '../../../../utils/formatEventsCount';

const viewportLabels: Record<Viewport, string> = {
  desktop: 'десктоп',
  tablet: 'планшет',
  mobile: 'телефон',
};

export const formatVisitMeta = ({ deviceId, viewport, events }: AnalyticsVisit) =>
  `Браузер ${formatDeviceTag(deviceId)} · ${viewportLabels[viewport]} · ${formatEventsCount(events.length)}`;
