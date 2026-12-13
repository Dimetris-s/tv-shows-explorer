# View и Presenter

## View

View — это JSX. Компонент отвечает только за отображение и не содержит логики.

Компонент всегда устроен одинаково: сверху вызывается презентер, ниже возвращается JSX.

В теле компонента допускаются только:

- вызов своего презентера с деструктуризацией результата;
- ранний `return` (`if (isLoading) return <Skeleton />;`);
- в JSX: `map` для отрисовки списков, условный рендеринг (`&&`, тернарник) и инлайновые классы Tailwind.

Запрещены:

- любые хуки, кроме своего презентера (`useState`, `useEffect`, `useMemo`, сторонние хуки);
- вычисления, переменные, функции и обработчики, объявленные в теле компонента;
- инлайн-стрелки и `function` в атрибутах JSX (`onClick={() => …}`).

## Presenter

Presenter — место, где модель соединяется с отображением. Это хук `use<Component>Presenter`, который готовит для View всё, что нужно для отрисовки: данные, флаги и готовые обработчики.

- Презентер привязан к одному компоненту и используется только им.
- Возвращает **один объект**, который компонент деструктурирует.
- Отдаёт **готовые обработчики**. Если обработчик нужно параметризовать внутри `map`, презентер отдаёт фабрику — функцию, возвращающую обработчик. В JSX это вызов фабрики, а не инлайн-стрелка: `onClick={handleSelect(show.id)}`.
- Если презентеру нужны пропсы, они **совпадают с пропсами компонента**. Тип описывается один раз в `<Component>.types.ts` и переиспользуется компонентом и презентером.
- Если компоненту нечего готовить (он просто рисует пропсы), презентер не создаётся.
- Лежит в `logic/` компонента: `Name/logic/useNamePresenter.ts`. В файле только сам хук: вычисления, форматирование и проверки — утилиты в `logic/utils/` (одна функция — один файл, `utils.md`), вспомогательные хуки — рядом в `logic/`.
- Презентер читается за пару секунд: в нём имена утилит и тасок, а не детали их реализации. Всё, что можно вынести в утилиту, выносится, даже три строки без переиспользования.
- Бизнес-логику не реализует сам, а вызывает таски (`docs/architecture/tasks.md`). Навигация (Router) — тоже в презентере. Аналитика — тоже: `track` из `@/lib/analytics` вызывается в обработчиках презентера, а события-результаты — после завершения таски.

## Пример

```ts
// ShowList/ShowList.types.ts
import type { Show } from '../types/show';

export type ShowListProps = {
  shows: Show[];
  onSelect: (id: number) => void;
};
```

```ts
// ShowList/logic/useShowListPresenter.ts
import type { ShowListProps } from '../ShowList.types';

export const useShowListPresenter = ({ shows, onSelect }: ShowListProps) => {
  const handleSelect = (id: number) => () => onSelect(id);

  return {
    shows,
    isEmpty: shows.length === 0,
    handleSelect,
  };
};
```

```tsx
// ShowList/ShowList.tsx
import type { ShowListProps } from './ShowList.types';
import { useShowListPresenter } from './logic/useShowListPresenter';

export const ShowList = (props: ShowListProps) => {
  const { shows, isEmpty, handleSelect } = useShowListPresenter(props);

  if (isEmpty) return <p className="text-muted-foreground">Ничего не найдено</p>;

  return (
    <ul className="grid grid-cols-3 gap-6">
      {shows.map((show) => (
        <li key={show.id}>
          <button type="button" onClick={handleSelect(show.id)}>
            {show.name}
          </button>
        </li>
      ))}
    </ul>
  );
};
```

## Антипримеры

```tsx
export const ShowList = ({ shows, onSelect }: ShowListProps) => {
  const [query, setQuery] = useState(''); // ❌ хук в компоненте: это работа презентера
  const filtered = shows.filter((s) => s.name.includes(query)); // ❌ вычисление в компоненте

  return (
    <ul>
      {filtered.map((show) => (
        // ❌ инлайн-стрелка: презентер должен отдать обработчик или фабрику
        <li key={show.id} onClick={() => onSelect(show.id)}>
          {show.name}
        </li>
      ))}
    </ul>
  );
};
```
