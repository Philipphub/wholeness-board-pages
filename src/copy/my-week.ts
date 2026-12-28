// Phil's own ideal week, as he lives it now: minutes for what he practices, true for what he eats.
// Every week on the site is drawn from it, the small pictures too. Only the minutes for each
// practice are public: no exercises, weights or repetitions.

export const DAYS = [
  ['Mo', 'Monday'],
  ['Tu', 'Tuesday'],
  ['We', 'Wednesday'],
  ['Th', 'Thursday'],
  ['Fr', 'Friday'],
  ['Sa', 'Saturday'],
  ['Su', 'Sunday'],
];

export interface Row {
  name: string;
  color: string;
  days: (number | true)[];
}

const daily = Array<true>(7).fill(true);

export const silence: Row[] = [
  { name: 'Silence', color: 'var(--silence)', days: [60, 15, 60, 15, 60, 15, 15] },
];

export const body: Row[] = [
  { name: 'Strength', color: 'var(--strength)', days: [15, 60, 15, 60, 15, 0, 0] },
  { name: 'Cardio', color: 'var(--cardio)', days: [0, 45, 0, 45, 0, 45, 30] },
  { name: 'Mobility', color: 'var(--mobility)', days: [30, 15, 30, 15, 30, 15, 0] },
  { name: 'Recovery', color: 'var(--recovery)', days: [10, 0, 10, 0, 10, 15, 15] },
];

export const food: Row[] = [
  { name: 'Muesli', color: 'var(--muesli)', days: daily },
  { name: 'Smoothie', color: 'var(--smoothie)', days: daily },
  { name: 'Meals', color: 'var(--meals)', days: daily },
];

/** What a row adds up to: "2 h 45". */
export const hours = (...rows: Row[]) => {
  const sum = rows.flatMap(({ days }) => days).reduce<number>((all, day) => all + Number(day), 0);
  return [`${Math.floor(sum / 60)} h`, sum % 60].filter(Boolean).join(' ');
};
