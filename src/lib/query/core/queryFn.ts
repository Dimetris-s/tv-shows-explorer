export type QueryKey = readonly unknown[];

export type QueryFn<T> = (context: { signal: AbortSignal }) => Promise<T>;
