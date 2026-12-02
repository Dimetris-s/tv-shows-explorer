import type { ShowGridProps } from './ShowGrid.types';
import { useShowGridPresenter } from './logic/useShowGridPresenter';

export const ShowGrid = (props: ShowGridProps) => {
  const { label, shows, highlightedGenre, Card, gridClassName } = useShowGridPresenter(props);

  return (
    <ul aria-label={label} className={gridClassName}>
      {shows.map((show) => (
        <li key={show.id}>
          <Card show={show} highlightedGenre={highlightedGenre} />
        </li>
      ))}
    </ul>
  );
};
