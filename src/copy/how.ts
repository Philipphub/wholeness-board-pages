// The How it works page's words and the screenshots that go with them, in page order: one week with
// the app, from the plan to what you learn from it. The words follow the App Store listing, which
// says how the app works; why it works this way is for the Method pages.
import overview from '../assets/screens/overview.png';
import session from '../assets/screens/session-mobility.png';
import silenceSit from '../assets/screens/silence-sit.png';
import summary from '../assets/screens/summary.png';
import template from '../assets/screens/template.png';
import today from '../assets/screens/today.jpg';
import week from '../assets/screens/week.png';

export const meta = {
  title: 'How Wholeness Board works',
  description:
    'Set your ideal week in the Template. Copy it to a week, tick off what you did each day, and see your progress over months in Summary.',
};

export const lead = {
  bold: 'Plan once.',
  light: 'Live the week.',
  intro: 'One week with the app, from the plan to what you learn from it.',
};

/** The room of the Silence tab, which Silence practice shows too. */
export const sitting = {
  shot: silenceSit,
  alt: 'The Silence tab during a sit: 108 people in practice, a dot for each of them, your own in blue at the center.',
  /** Under the words, small: the people in the picture are made up, and it says so. */
  note: 'The people in this picture are examples.',
};

/** The moments of a week, one screen of the app for each. */
export const moments = [
  {
    bold: 'Once,',
    light: 'write down your ideal week.',
    text: 'Minutes for what you practice, grams for what you eat, on the days you choose. The app calls it your Template.',
    shot: template,
    alt: 'The Template: a week of practice planned in minutes for each day.',
  },
  {
    bold: 'Every week',
    light: 'starts as a copy.',
    text: 'One tap fills the new week. Change what life changes, and carry over to your ideal week what should stay.',
    shot: week,
    alt: 'A week of practice: minutes per day for each category, most of them logged.',
  },
  {
    bold: 'Every day,',
    light: 'tick off what you did.',
    text: 'Or log what really happened, if it went differently. It works offline, and past weeks stay editable.',
    shot: today,
    alt: 'Today: the day’s meals, ticked off one by one.',
  },
  {
    bold: 'When you train,',
    light: 'the app counts for you.',
    text: 'Build routines from a built-in list of exercises or your own. During a session, the app counts your holds and rests, and shows what you did last time.',
    shot: session,
    alt: 'A mobility session: the hold of a hip stretch counting down for one side.',
  },
  {
    bold: 'When you sit,',
    light: 'you see how many sit with you.',
    text: 'A number, and a dot for each person in practice right now. No names, no chat, no streaks. Afterwards, the minutes go into your week.',
    ...sitting,
  },
  {
    bold: 'On Sunday,',
    light: 'see how the week went.',
    text: 'What you planned beside what you did, for each category.',
    shot: overview,
    alt: 'Overview: each practice category’s sessions day by day, and the hours done of the hours planned.',
  },
  {
    bold: 'After months,',
    light: 'see which habits hold.',
    text: 'Practice, Mufreso and Supplements over time, each against your plan. This part is Pro. For Silence it is free.',
    shot: summary,
    alt: 'Summary: the share of planned practice sessions done in the last month, as a line over the weeks.',
  },
];

export const after = 'Then improve your ideal week a little, and the next one starts better.';

/** Everything a week can hold, in the app's own colours. */
export const parts = {
  bold: 'Eleven categories.',
  light: 'You choose what goes in them.',
  groups: [
    {
      name: 'Practice',
      unit: 'in minutes',
      categories: [
        { name: 'Silence', color: 'var(--silence)' },
        { name: 'Strength', color: 'var(--strength)' },
        { name: 'Cardio', color: 'var(--cardio)' },
        { name: 'Mobility', color: 'var(--mobility)' },
        { name: 'Recovery', color: 'var(--recovery)' },
        { name: 'Discipline', color: 'var(--discipline)' },
      ],
    },
    {
      name: 'Mufreso',
      unit: 'in grams',
      categories: [
        { name: 'Muesli', color: 'var(--muesli)' },
        { name: 'Smoothie', color: 'var(--smoothie)' },
        { name: 'Meals', color: 'var(--meals)' },
        { name: 'Additions', color: 'var(--additions)' },
      ],
    },
    {
      unit: 'By the piece or in grams',
      categories: [{ name: 'Supplements', color: 'var(--supplements)' }],
    },
  ],
};

export const more = [
  { label: 'Prices, and what stays free', href: '/pricing/' },
  { label: 'Questions and answers', href: '/faq/' },
];
