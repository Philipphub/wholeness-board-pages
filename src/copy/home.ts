// The homepage's words and the screenshots that go with them, section by section in page order.
// The names of the ideas and the lines under their stones are in ideas.ts, the prices in pricing.ts.
import portrait from '../assets/maker.jpg';
import roomSit from '../assets/room-sit.jpg';
import roomTrain from '../assets/room-train.jpg';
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
    'A weekly planner for iPhone, built on three ideas: Silence at the center, the essentials your body needs, and food that is always ready. One ideal week brings them together.',
};

export const problem = {
  bold: 'The wellness\u00a0market sells\u00a0pieces.',
  light: 'Not the whole.',
  text: 'A program for muscle. A course for flexibility. An app for the mind. Meanwhile the world keeps speeding up and pulls you apart. But the whole is still in you.',
};

export const path = {
  bold: ['Three ideas.', 'One ideal week.'],
  light: 'A whole life.',
  text: 'Wholeness is already in you. Silence, the body and food are how you practice it. One ideal week brings them together.',
};

export const silence = {
  bold: 'Find your direction again.',
  light: 'With your mind exactly as it is.',
  quiet:
    'The world pulls you in every direction. Then meditation gives you one more job: quiet your mind. And you wonder: am I doing this right?',
  clear:
    'Silence practice frees you from that. Sit down and let your mind do whatever is easiest. Silence does the work. Over weeks and months, your inner compass finds north again.',
  practice: {
    title: 'The one practice you can’t fail.',
    text: 'You sit down and open the space, and that alone is already enough.',
    under: 'Right here. The page goes quiet with you.',
  },
  photo: { alt: 'A wooden stool on a light rug, in front of a bare wall.', line: 'I started on a couch. Now I sit here.' },
  figures: [
    { big: '10+', line: 'years I’ve practiced' },
    { big: '3 hours', line: 'live each week, plus 15 minutes on the other four mornings' },
    { big: '476', line: 'live sessions on YouTube' },
  ],
  safety: 'Not medical advice. If you feel overwhelmed, seek professional support first.',
};

export const athlete = {
  bold: 'What your body really needs.',
  light: 'The essentials, for life.',
  quiet:
    'There is endless advice about the body: more programs, more machines, more to keep up with.',
  clear:
    'Your body only needs the essentials: strength, cardio, mobility, recovery and good food. Silence sits at the center and shows you which one needs you now.',
  tuning: {
    bold: 'You don’t max them out.',
    light: 'You tune them.',
    text: 'Turn each one up or down as your life changes, and keep a living baseline in all of them. Not medals, not performance.',
  },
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
  now: {
    title: 'My ideal week right now',
    season: 'In summer it looks different.',
    under: 'You don’t need all of this to begin. Start with Silence.',
  },
};

export const mufreso = {
  bold: 'Eat well for life.',
  light: 'In a world built against it.',
  quiet:
    'Ultra-processed food is everywhere: full of sugar, low in fiber, always ready. You can’t change that world. But you can change what’s waiting at home.',
  clear:
    'Mufreso is the way out: an ingredient-based nutrition system, built around the three meals that fit the most good food into the least effort: muesli, smoothie and one-pot. Just add liquid.',
  /** The name, letter by letter. */
  parts: [
    { bold: 'Mu', rest: 'esli', role: 'The morning anchor', what: 'Oats, nuts, protein, liquid.' },
    { bold: 'Fre', rest: 'ezer', role: 'The engine', what: 'Fruit, vegetables and herbs that wait for you.' },
    { bold: 'S', rest: 'moothie', role: 'The daytime fuel', what: 'Frozen fruit, kefir or water, seeds.' },
    { bold: 'O', rest: 'ne-pot', role: 'The recovery meal', what: 'Dry carbs, frozen vegetables and protein in one pot.' },
  ],
  healthy: {
    bold: 'One of the healthiest ways to eat.',
    light: 'And one of the\u00a0easiest to\u00a0keep\u00a0up.',
    quote:
      '“I’ve done parts of it for more than ten years, and all of it for more than two. I no longer stand there every day wondering what to eat and how to prepare it. I only maintain the system. That’s a huge relief for my mind.”',
  },
  figures: [
    { big: '28', line: 'ingredients in one pot' },
    { big: '40+', line: 'different ingredients in a single day' },
    { big: '30–60 min', line: 'on the weekend to refill what is empty' },
  ],
  under: 'You don’t need all of this to eat well. Start with a handful.',
  more: 'See the whole method',
};

export const week = {
  bold: 'Anyone can have a healthy day.',
  light: 'Your ideal week makes it last a lifetime.',
  quiet:
    'A whole life needs all of it: Silence, training, good food. Not now and then, when you feel like it. Every week.',
  clear:
    'That’s why your ideal week is the key. Write it down once, live it, and make it a little better each time.',
};

export const hub = {
  bold: 'The world pulls\u00a0you\u00a0apart.',
  light: 'This room holds\u00a0you\u00a0together.',
  quiet: 'Gyms have no place for Silence. Yoga studios have no squat rack.',
  clear:
    'So I brought everything into one room of 20 square meters: my Wholeness Hub. When everything is this close, the right choice becomes the easy one.',
  figures: [
    { big: '1 to 5', line: 'steps to every practice' },
    { big: 'Zero', line: 'commute, waiting or membership fees' },
    { big: '24/7', line: 'open' },
  ],
  best: {
    bold: 'Wholeness Board works best with your own Wholeness Hub.',
    rest: 'The app holds your week, the room brings it to life.',
  },
  under: 'Start with one corner for Silence. The rest can grow from there.',
  more: 'Build your own Wholeness Hub',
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

/** Phil's room, in the two photos that show it. */
export const room = [
  { src: roomSit, alt: 'One half of the room: a wooden stool on a light rug, calligraphy on the wall.' },
  { src: roomTrain, alt: 'The other half: a squat rack, a bench and an indoor bike, right beside the bed.' },
];

/** Who made it. The words are the maker's own, shortened and approved. */
export const maker = {
  bold: 'I built this to\u00a0stay\u00a0whole.',
  light: 'Now it’s yours.',
  quiet:
    'The modern world works against your body and mind, every hour of every day. It floods you with engineered food, keeps you sitting, hijacks your attention and never lets you rest. No generation before us has faced a force like this.',
  clear:
    'I didn’t want to run from it. I built something stronger: Silence, training, good food and one ideal week. No guru, no mentor, no perfect conditions. I live it myself, week after week, and you don’t have to start from zero.',
  name: 'Phil',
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
  bold: 'Wholeness is already\u00a0in\u00a0you.',
  light: 'Start with Silence.',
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
