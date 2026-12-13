import { ChartColumn } from 'lucide-react';

import { paths } from '@/constants/paths';
import { Link } from '@/components/Link';
import { StatePanel } from '@/components/StatePanel';

export const AnalyticsEmpty = () => {
  return (
    <StatePanel
      role="status"
      illustration={
        <ChartColumn
          aria-hidden="true"
          className="size-24 text-muted-foreground"
          strokeWidth={1.25}
        />
      }
      overline="Пустой зал"
      overlineTone="muted"
      title="Событий пока нет"
      description="События появятся после первых действий на сайте. Сервер хранит их в памяти, рестарт всё стирает."
      action={
        <Link to={paths.home} variant="default">
          К поиску
        </Link>
      }
    />
  );
};
