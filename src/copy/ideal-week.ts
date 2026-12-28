// The words of the page about the ideal week, from Phil's design in Paper.
import template from '../assets/screens/template.png';
import { idealWeek, wholenessHub, type IdeaCopy } from './ideas';

export const page: IdeaCopy = {
  meta: {
    title: 'Your ideal week: Wholeness Board',
    description:
      'Anyone can have a healthy day. Your ideal week makes it last a lifetime: write it down once, live it, and make it a little better each time.',
  },
  idea: idealWeek,
  title: {
    bold: 'Anyone can have a healthy day.',
    light: 'Your ideal week\nmakes it last a\u00a0lifetime.',
  },
  intro: 'Write it down once, live it, and make it a little better each time.',
  app: {
    bold: 'One tap, and your\u00a0week is\u00a0ready.',
    text: 'The Template holds your ideal week, and a copy of it becomes the week. You log the week and tick off the day. Summary shows what happened over time, so you can improve the template. Summary is part of Pro. For Silence it’s free.',
    shot: template,
    alt: 'The Template: a week of practice planned in minutes for each day.',
  },
  next: {
    label: 'Where your week comes to life',
    to: wholenessHub,
    line: 'The week gives your habits a time. The Hub gives them a place.',
  },
};

export const known = {
  title: 'Do what you already\u00a0know is\u00a0good for\u00a0you.',
  quiet:
    'Eat well, move, rest, practice Silence. Most people know. The hard part is doing it week after week, for years.',
  clear:
    'That’s a structure problem, not a knowledge problem. So give it a structure: one week, written down once.',
};

export const carries = {
  title: 'The system carries you when your motivation fails.',
  quiet: 'If you decide anew every day, a tired evening decides for you.',
  clear:
    'So decide once, in a calm moment. Every new week starts as a copy of your ideal week.',
  from: 'Your ideal week',
  copies: ['This week', 'Next week', 'The week after'],
};

export const fits = {
  title: 'All of it fits into one week.',
  clear:
    'This is my ideal week right now, in minutes. Silence and training together take less than two hours a day on average.',
  quote: '“No guru, no mentor, no perfect conditions.\nI live it myself, week after week.”',
};

export const better = {
  title: 'Every week makes the next one better.',
  quiet: 'You missed a session? That’s not a failure, and there is no\u00a0streak to\u00a0lose.',
  clear:
    'It shows you what doesn’t fit your life yet. Improve your ideal week, and the next one starts better.',
};

/** The loop that keeps it alive, in the order of its arrows. */
export const loop = [
  { name: 'Write it down', text: 'Your ideal week, the blueprint.' },
  { name: 'Live the week', text: 'A copy for one real week.' },
  { name: 'Look at what happened', text: 'What worked, and what didn’t.' },
  { name: 'Improve your ideal week', text: 'It fits your life better each time.' },
];

/** How a week begins: for each row of the week, seven days, 1 for a filled one. */
const empty = '0000000';
export const grow = {
  bold: 'Start with ten minutes of Silence.',
  light: 'Let your week grow from\u00a0there.',
  steps: [
    {
      title: 'First',
      text: 'Silence, ten\u00a0minutes a\u00a0day.',
      week: ['1111111', empty, empty, empty, empty, empty, empty, empty],
    },
    {
      title: 'Then',
      text: 'Training, one\u00a0session at\u00a0a\u00a0time.',
      week: ['1111111', '0100000', '0001000', '1000100', '0000010', empty, empty, empty],
    },
    {
      title: 'With time',
      text: 'Good food, starting with one meal.',
      week: ['1111111', '0101000', '0001010', '1010100', '1000011', '1111111', empty, empty],
    },
  ],
};
