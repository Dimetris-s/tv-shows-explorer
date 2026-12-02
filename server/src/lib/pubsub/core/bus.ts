type Listener = () => void;

const topics = new Map<string, Set<Listener>>();

export const subscribe = (topic: string, listener: Listener) => {
  const listeners = topics.get(topic) ?? new Set<Listener>();
  topics.set(topic, listeners);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const publish = (topic: string) => {
  for (const listener of topics.get(topic) ?? []) listener();
};
