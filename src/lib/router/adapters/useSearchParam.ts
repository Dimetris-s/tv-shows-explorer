import { useSearchParams } from 'wouter';

export const useSearchParam = (name: string) => {
  const [params, setParams] = useSearchParams();

  const setValue = (value: string | null) =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (value === null) next.delete(name);
      else next.set(name, value);
      return next;
    });

  return [params.get(name), setValue] as const;
};
