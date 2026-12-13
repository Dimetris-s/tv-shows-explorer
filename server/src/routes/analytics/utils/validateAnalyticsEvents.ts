import type { z } from 'zod';

import type { ClientEvent, InvalidEvent } from '#contract/index.ts';

import { eventEnvelopeSchema, eventPropsSchemas } from '../schemas/eventSchemas.ts';

type ValidatedEvents = { events: ClientEvent[]; invalidEvents: InvalidEvent[] };

const describeIssue = (error: z.ZodError, prefix: string) => {
  const [issue] = error.issues;
  const path = [prefix, ...(issue?.path ?? []).map(String)].filter(Boolean).join('.');
  return `${path || 'event'}: ${issue?.message ?? 'bad value'}`;
};

const readName = (payload: unknown) =>
  typeof payload === 'object' && payload !== null && 'name' in payload ? String(payload.name) : '—';

const isKnownName = (name: string): name is keyof typeof eventPropsSchemas =>
  Object.hasOwn(eventPropsSchemas, name);

type Envelope = z.infer<typeof eventEnvelopeSchema>;

const isClientEvent = (event: Envelope): event is ClientEvent & Envelope =>
  isKnownName(event.name) && eventPropsSchemas[event.name].safeParse(event.props).success;

const explainRejection = ({ name, props }: Envelope) => {
  if (!isKnownName(name)) return `Unknown event: ${name}`;
  const result = eventPropsSchemas[name].safeParse(props);
  return result.success ? 'props: bad value' : describeIssue(result.error, 'props');
};

const parseEvent = (payload: unknown): ClientEvent | string => {
  const envelope = eventEnvelopeSchema.safeParse(payload);
  if (!envelope.success) return describeIssue(envelope.error, '');
  return isClientEvent(envelope.data) ? envelope.data : explainRejection(envelope.data);
};

export const validateAnalyticsEvents = (payloads: unknown[]): ValidatedEvents => {
  const result: ValidatedEvents = { events: [], invalidEvents: [] };
  payloads.forEach((payload) => {
    const eventOrReason = parseEvent(payload);
    if (typeof eventOrReason === 'string') {
      result.invalidEvents.push({ name: readName(payload), reason: eventOrReason, payload });
      return;
    }
    result.events.push(eventOrReason);
  });
  return result;
};
