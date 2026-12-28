// The words of the page about the Wholeness Hub, from Phil's design in Paper.
import template from '../assets/screens/template.png';
import { inDepth, silenceAthlete, silencePractice, wholenessHub, type IdeaCopy } from './ideas';

export const page: IdeaCopy = {
  meta: {
    title: 'The Wholeness Hub: Wholeness Board',
    description:
      'One room, everything that keeps you whole: Silence, training and rest, so close that the right choice becomes the easy one. Start today, with one corner.',
  },
  idea: wholenessHub,
  title: { bold: 'One room.', light: 'Everything that keeps you whole.' },
  intro:
    'Bring Silence, training and rest so close that the right choice becomes the easy one. You can start today, with one corner.',
  app: {
    bold: 'The app holds\u00a0your\u00a0week.',
    light: 'The room brings\u00a0it\u00a0to\u00a0life.',
    text: 'Wholeness Board works best with your own Wholeness Hub. Your week tells you what to practice today. The room has it ready, one to five steps away.',
    cut: true,
    shot: template,
    alt: 'The Template: a week of practice planned in minutes for each day.',
  },
  next: { label: 'Start with your corner', to: silencePractice },
};

/** What stands in the room, by place. */
export const places = [
  { key: 'silence', name: 'Silence', what: 'A stool' },
  { key: 'strength', name: 'Strength', what: 'A rack' },
  { key: 'cardio', name: 'Cardio', what: 'A bike' },
  { key: 'mobility', name: 'Mobility', what: 'A mat' },
  { key: 'recovery', name: 'Recovery', what: 'A bed' },
];

type Has = 'No' | 'A little' | 'Yes';

export const apart = {
  bold: 'The world pulls\u00a0you\u00a0apart.',
  light: 'This room holds\u00a0you\u00a0together.',
  quiet:
    'Gyms have no place for Silence. Yoga studios have no squat rack. So you travel from place to place, or you leave out half of what keeps you whole.',
  /** Where you can practice what. The short names are for a phone. */
  where: [
    { long: 'Gym', short: 'Gym' },
    { long: 'Yoga studio', short: 'Yoga' },
    { long: 'Your Wholeness Hub', short: 'Your Hub' },
  ],
  rows: [
    { name: 'Silence', color: 'var(--silence)', has: ['No', 'A little', 'Yes'] },
    { name: 'Strength', color: 'var(--strength)', has: ['Yes', 'No', 'Yes'] },
    { name: 'Cardio', color: 'var(--cardio)', has: ['Yes', 'No', 'Yes'] },
    { name: 'Mobility', color: 'var(--mobility)', has: ['A little', 'Yes', 'Yes'] },
  ] as { name: string; color: string; has: Has[] }[],
};

export const mine = {
  bold: 'Mine fits into',
  light: '20 square meters.',
  quiet:
    'Commercial gyms have 50 machines. The human body only needs the essentials. This is the ordinary room I sit, train and sleep in.',
  things: [
    { name: 'Silence', color: 'var(--silence)', what: 'A wooden stool and a carpet' },
    { name: 'Strength', color: 'var(--strength)', what: 'A squat rack, a bench, dumbbells' },
    { name: 'Cardio', color: 'var(--cardio)', what: 'An indoor bike' },
    { name: 'Mobility', color: 'var(--mobility)', what: 'Free floor and a mat' },
    { name: 'Recovery', color: 'var(--recovery)', what: 'My bed, foam rollers, a massage gun' },
  ],
  figures: [
    { big: '1 to 5', line: 'steps to every practice' },
    { big: 'Zero', line: 'commute' },
    { big: 'Zero', line: 'waiting, zero membership fees' },
    { big: '24/7', line: 'open' },
  ],
  more: { label: 'Read my story, in depth', href: inDepth(silenceAthlete) },
};

export const grow = {
  bold: 'Start with one corner.',
  light: 'Let it grow.',
  quiet:
    'You don’t need a squat rack or a spare room to begin. Your bed is already there. The rest comes one piece at a time.',
  steps: [
    {
      when: 'First',
      title: 'One corner for Silence',
      text: 'A stool or a cushion, and nothing around it. With that, you already have a Hub.',
      has: ['silence', 'recovery'],
    },
    {
      when: 'Then',
      title: 'Floor to move on',
      text: 'Enough space to stretch and roll out. Keep it free, so you never have to clear it first.',
      has: ['silence', 'recovery', 'mobility'],
    },
    {
      when: 'Next',
      title: 'One tool for strength',
      text: 'A pair of dumbbells takes up less space than a chair. Start there.',
      has: ['silence', 'recovery', 'mobility', 'strength'],
    },
    {
      when: 'With time',
      title: 'What you really use',
      text: 'A bench, a rack, a bike. Add one piece at a time, at your own pace.',
      has: ['silence', 'recovery', 'mobility', 'strength', 'cardio'],
    },
  ],
};

export const quote = 'It is the highest form of self\u2060-\u2060respect you can build.';

export const grounds = {
  bold: 'It grounds you.',
  light: 'It never cages you.',
  quiet:
    'In winter, about 90 percent of my practice happens in this room. In summer it’s closer to half. The rest is running outside, training in parks and swimming in the lake, with other people.',
};
