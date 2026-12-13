export type PluralForms = [one: string, few: string, many: string];

const pluralRules = new Intl.PluralRules('ru');

export const pluralize = (count: number, [one, few, many]: PluralForms) => {
  const rule = pluralRules.select(count);
  if (rule === 'one') return `${count} ${one}`;
  if (rule === 'few') return `${count} ${few}`;
  return `${count} ${many}`;
};
