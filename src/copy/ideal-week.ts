// The words of the page about your ideal week, from docs/method/template.md in the app repo.
import template from '../assets/screens/template.png';
import { silencePractice, type IdeaCopy } from './ideas';

export const page: IdeaCopy = {
  meta: {
    title: 'Your ideal week: Wholeness Board',
    description:
      'Write your ideal week down once, live each week from it, and improve it a little every week, so good habits run on structure instead of willpower.',
  },
  name: { bold: 'Your ideal week' },
  intro:
    'Write your ideal week down once, live each week from it, and improve it a little every week, so good habits run on structure instead of willpower.',
  before: [
    {
      id: 'doing-it',
      title: 'Doing it, not knowing it',
      text: [
        'Most people know what is good for them: eat well, move, rest, practice Silence. The hard part is doing it week after week, for years. That is a structure problem, not a knowledge problem.',
      ],
    },
    {
      id: 'once',
      title: 'Written down once',
      text: [
        'What you eat, how you train and when you practice Silence, all in one place. The app calls it your Template.',
      ],
    },
    {
      id: 'copy',
      title: 'Every week is a copy',
      text: [
        'You don’t plan each week from scratch. The week is a copy of the template, and you note where the real week went differently.',
      ],
    },
  ],
  picture: { id: 'loop', title: 'The loop' },
  after: [
    {
      id: 'why-it-lasts',
      title: 'Why it lasts',
      text: [
        'The decision is made once, in the template, not every day. The right choice becomes the default choice, so habits stay sustainable when motivation is low.',
      ],
    },
  ],
  not: [
    'A rigid plan you must hit',
    'A scorecard',
    'A streak or motivation system',
    'A setup you do once and forget',
  ],
  app: {
    light: 'it is one tap.',
    text: 'The Template holds the ideal week, and a copy of it becomes the week. You log the week and tick off the day. Summary shows what happened over time, so you can improve the template.',
    shot: template,
    alt: 'The Template: a week of practice planned in minutes for each day.',
  },
  next: { label: 'Where it all comes from', to: silencePractice },
};

/** Around the ring, clockwise from the top. */
export const loop = [
  { name: 'Build the template', text: 'Your ideal week, the blueprint.' },
  { name: 'Live the week', text: 'A copy for one real week.' },
  { name: 'Look at what happened', text: 'What worked, and what didn’t.' },
  { name: 'Improve the template', text: 'It fits your life better each time.' },
];

export const quote = 'The system carries you when your motivation fails.';
