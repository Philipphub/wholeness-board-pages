// The homepage's words and the screenshots that go with them, section by section in page order.
// The story's lines are the ones the app tells when it is first opened; the rest follows the App
// Store listing.
import silenceRoom from '../assets/screens/silence.png';
import silenceSit from '../assets/screens/silence-sit.png';
import summary from '../assets/screens/summary.png';
import template from '../assets/screens/template.png';
import today from '../assets/screens/today.jpg';
import week from '../assets/screens/week.png';

export const meta = {
  title: 'Wholeness Board: plan once, live the week',
  description:
    'Wholeness Board is a weekly planner for iPhone. Set your ideal week of meals, training and supplements once, then tick off each day as it happens.',
};

export const hero = {
  bold: 'Stay whole',
  light: 'for a lifetime.',
  intro:
    'Wholeness Board is a weekly planner for iPhone. Set your ideal week of meals, training and supplements once, then tick off each day as it happens.',
  note: 'Free to plan and log. No ads, no tracking.',
  shot: today,
  alt: 'Today in Wholeness Board: the day’s meals, ticked off one by one.',
};

/** The story: a bold line, a light line, and the line under them. */
export const story = [
  {
    part: 'The problem',
    bold: 'The wellness market sells pieces.',
    light: 'Not the whole.',
    sub: 'A program for muscle. A course for flexibility. An app for the mind.',
  },
  {
    part: 'The problem',
    bold: 'The world keeps speeding up.',
    light: 'It works against body and mind.',
    sub: 'Ultra-processed food. A life that needs no movement. An attention economy.',
  },
  {
    part: 'The answer',
    bold: 'Start with Silence.',
    light: 'A few practices around it.',
    sub: 'You don’t max them out. You tune them.',
  },
  {
    part: 'The answer',
    bold: 'The world keeps pulling.',
    light: 'A way to stay whole.',
    sub: 'Write your ideal week down once. Improve it a little every week.',
  },
];

export const how = {
  title: 'Plan, log, look back',
  more: { label: 'How it works, screen by screen', href: '/how-it-works/' },
  steps: [
    {
      name: 'Plan',
      line: 'Set your ideal week once.',
      detail: 'Template: what you plan for each day of the week.',
      shot: template,
      alt: 'The Template: a week of practice planned in minutes for each day.',
      // How far down the screenshot the close look starts, as a share of its height.
      from: 0.218,
    },
    {
      name: 'Log',
      line: 'Plan once. Tick off the day.',
      detail: 'Tick off what you did and log what really happened. Past weeks stay editable.',
      shot: today,
      alt: 'Today: a smoothie’s ingredients, each ticked off.',
      from: 0.566,
    },
    {
      name: 'Look back',
      line: 'See whether your week stays whole, with Pro.',
      detail: 'Summary over the months, each pillar against your plan.',
      shot: summary,
      alt: 'Summary: the share of planned practice sessions done in the last month, as a line over the weeks.',
      from: 0.242,
    },
  ],
};

export const pillars = {
  title: 'Three pillars',
  silence: {
    name: 'Silence',
    line: 'Sit with an open end, for 15 to 60 minutes, or for a length of your own up to three hours.',
    shot: silenceRoom,
    alt: 'The Silence tab: 64 people in practice now, a dot for each of them.',
  },
  practice: {
    name: 'Practice',
    line: 'Strength, Cardio, Mobility, Recovery and Discipline, in minutes.',
    shot: week,
    alt: 'A week of practice: minutes per day for each category.',
  },
  mufreso: {
    name: 'Mufreso',
    line: 'Muesli, Smoothie and Meals, every ingredient in grams. Supplements by the piece, additions by the gram.',
    shot: today,
    alt: 'Today’s meals, ingredient by ingredient, in grams.',
  },
  mufresoName:
    'Mufreso stands for Muesli, Freezer, Smoothie, Onepot: food stored dry or frozen and put together in minutes.',
  foot: 'The eleven categories are fixed. You choose what goes in them.',
};

export const silence = {
  title: 'Sit in silence with others.',
  line: 'A number, and a dot for each person. No names, no chat, no streaks.',
  shot: silenceSit,
  alt: 'A sit in progress: you and 63 others, your own dot in blue at the centre.',
};

export const pro = {
  title: 'Free and Pro',
  more: { label: 'Prices, and what stays free', href: '/pricing/' },
  free: 'Every week you plan and log stays free, and so does Silence.',
  pro: 'Pro opens Summary for Practice, Mufreso and Supplements.',
  plans: 'Choose monthly or yearly. The yearly plan starts with a two-week free trial.',
};

export const data = {
  title: 'Your data',
  lines: [
    'Your data lives on your iPhone first, so the app keeps working offline.',
    'No ads, no tracking.',
    'Delete your account and its data at any time.',
  ],
};

export const close = {
  bold: 'Durable habits,',
  light: 'built week by week.',
};
