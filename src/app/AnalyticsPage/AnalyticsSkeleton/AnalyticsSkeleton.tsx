import { Skeleton } from '@/components/Skeleton';

export const AnalyticsSkeleton = () => {
  return (
    <div
      aria-busy="true"
      aria-label="Загружаем аналитику"
      className="flex flex-wrap items-start gap-6"
    >
      <div className="flex max-w-[340px] flex-[1_1_300px] flex-col gap-3 rounded-lg border border-border bg-card p-4">
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
      </div>
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
        <Skeleton className="h-14 w-64" />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3">
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
        </div>
        <Skeleton className="h-5 w-80" />
        <Skeleton className="h-96 w-full" />
      </div>
    </div>
  );
};
