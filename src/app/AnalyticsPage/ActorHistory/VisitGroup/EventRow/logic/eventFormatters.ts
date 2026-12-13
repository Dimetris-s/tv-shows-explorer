import type { EventFormatters } from '../types/eventFormatter';
import { accountFormatters } from './formatters/accountFormatters';
import { navigationFormatters } from './formatters/navigationFormatters';
import { searchFormatters } from './formatters/searchFormatters';

export const eventFormatters: EventFormatters = {
  ...navigationFormatters,
  ...searchFormatters,
  ...accountFormatters,
};
