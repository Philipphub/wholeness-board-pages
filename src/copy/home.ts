// The homepage's words and the screenshots that go with them, section by section in page order.
// The names of the ideas and the lines under their stones are in ideas.ts, the prices in pricing.ts.
import portrait from '../assets/maker.jpg';
import summary from '../assets/screens/summary.png';
import template from '../assets/screens/template.png';
import today from '../assets/screens/today.jpg';
import { pro as proPlan } from './pricing';

export const meta = {
  title: 'Wholeness Board: plan once, live the week',
  description:
    'Wholeness Board is a weekly planner for iPhone. Set your ideal week of meals, training and supplements once, then tick off each day as it happens.',
};

export const hero = {
  bold: 'Stay whole',
  light: 'for a lifetime.',
  intro:
    'A weekly planner for iPhone, built on three ideas: Silence at the center, a few body practices around it, and food that is always ready. One ideal week brings them together.',
  /** The same on a phone, short enough to keep the button in view. */
  introShort:
    'A weekly planner for iPhone. Three ideas, one ideal week, and Silence at the center.',
};

export const problem = {
  bold: 'The wellness market sells pieces.',
  light: 'Not the whole.',
  text: 'A program for muscle. A course for flexibility. An app for the mind. Meanwhile the world keeps speeding up and pulls you apart. But the whole is still in you.',
};

export const path = {
  bold: ['Three ideas.', 'One ideal week.'],
  light: 'A whole life.',
  text: 'Wholeness is already in you. Silence, the body and food are how you practice it. One ideal week brings them together.',
};

export const silence = {
  bold: 'You simply arrive.',
  light: 'With your mind as it is.',
  text: 'If it wants to think, let it think. If it wants a technique, let it use the technique. If it feels nothing, that’s fine too.',
  under: 'Right here. The page goes quiet with you.',
  safety: 'Not medical advice. If you feel overwhelmed, seek professional support first.',
};

export const athlete = {
  bold: 'You don’t max them out.',
  light: 'You tune them.',
  text: 'Silence at the core, five essential pillars around it. Turn each one up or down as your life changes, and keep a living baseline in all of them. Not medals, not performance.',
  core: 'Silence',
  layer: 'The Enabling Layer',
  /** Where each dial stands, from 0 to 1. */
  dials: [
    { name: 'Recovery', color: 'var(--recovery)', set: 0.55 },
    { name: 'Nutrition', color: 'var(--nutrition)', set: 0.8 },
    { name: 'Strength', color: 'var(--strength)', set: 0.65 },
    { name: 'Cardio', color: 'var(--cardio)', set: 0.38 },
    { name: 'Mobility', color: 'var(--mobility)', set: 0.5 },
  ],
};

export const mufreso = {
  bold: 'It needs restocking.',
  light: 'Not motivation.',
  text: 'Dry and frozen ingredients, made ready with liquid. Eating well needs no daily decision, no spoiled food and no cooking skill.',
  /** The name, letter by letter. */
  parts: [
    { bold: 'Mu', rest: 'esli', role: 'The morning anchor', what: 'Oats, nuts, protein, liquid.' },
    { bold: 'Fre', rest: 'ezer', role: 'The engine', what: 'If the freezer is empty, the system breaks.' },
    { bold: 'S', rest: 'moothie', role: 'The daytime fuel', what: 'Frozen fruit, kefir or water, seeds.' },
    { bold: 'O', rest: 'ne-pot', role: 'The recovery meal', what: 'Dry carbs, frozen vegetables and protein in one pot.' },
  ],
};

export const week = {
  bold: 'Write it down once.',
  light: 'Improve it every week.',
  text: 'When you practice Silence, how you train, what you eat. Every week starts as a copy, and you note where the real one went differently.',
};

export const app = {
  bold: 'The app carries it.',
  light: 'Week after week.',
  more: { label: 'See one week with the app', href: '/how-it-works/' },
  steps: [
    {
      name: 'Plan it once',
      line: 'The Template holds your ideal week. Copy it to a new week with one tap.',
      shot: template,
      alt: 'The Template: a week of practice planned in minutes for each day.',
    },
    {
      name: 'Live the day',
      line: 'Tick off what you did, and change what went differently. It works offline.',
      shot: today,
      alt: 'Today: the day’s meals, ticked off one by one.',
    },
    {
      name: 'Keep improving',
      line: 'See over months what held and what slipped. Then improve your ideal week.',
      shot: summary,
      alt: 'Summary: the share of planned practice sessions done in the last month, as a line over the weeks.',
    },
  ],
};

/** Who made it. The words are the maker's own, shortened and approved. */
export const maker = {
  bold: 'I built this',
  light: 'for my own week first.',
  text: 'There is a lot to keep in mind: Silence, training, food, supplements. I built this app to bring it all together and stay consistent. Silence practice, the Silence Athlete and Mufreso show what matters. The ideal week helps you manage it, item by item. Healthy habits grow from that, and out of them, wholeness emerges.',
  name: 'Philipp Dam',
  photo: portrait,
};

const [monthly, yearly] = proPlan.plans;

export const pro = {
  bold: 'Free to plan and log.',
  light: 'Pro keeps you consistent.',
  more: { label: 'Prices, and what stays free', href: '/pricing/' },
  free: {
    price: '€0',
    line: 'Your ideal week, every real week, logging, routines, Silence and exporting your data. Free, for good.',
  },
  pro: {
    price: monthly.price,
    per: `${monthly.per}, or ${yearly.price} ${yearly.per}`,
    line: 'See your progress in Practice, Mufreso and Supplements: which habits hold, which weekdays carry them and how your lifts grow. The yearly plan starts with two weeks free.',
  },
};

export const end = {
  bold: 'Wholeness is already in you.',
  light: 'Start with Silence.',
};

/** The last line of the other pages. */
export const close = {
  bold: 'Durable habits,',
  light: 'built week by week.',
};

/** The one-minute sit. */
export const sit = {
  start: 'Sit for one minute',
  leave: 'Leave',
  bold: 'That was one minute.',
  light: 'With your mind as it was.',
  text: 'In the app a sit has an open end, and you see a dot for each person in practice with you.',
  next: { label: 'See the three ideas', href: '/#ideas' },
  again: 'Sit again',
};
