// The How it works page's words and the screenshots that go with them, in page order. The words
// follow the App Store listing, which says how the app works; why it works this way is for the
// Method pages.
import mufresoWeek from '../assets/screens/mufreso-week.png';
import overview from '../assets/screens/overview.png';
import routine from '../assets/screens/routine.png';
import silenceRoom from '../assets/screens/silence.png';
import summary from '../assets/screens/summary.png';
import template from '../assets/screens/template.png';
import today from '../assets/screens/today.jpg';
import week from '../assets/screens/week.png';

export const meta = {
  title: 'How Wholeness Board works',
  description:
    'Set your ideal week in the Template. Copy it to a week, tick off what you did each day, and look back over months in Summary.',
};

export const lead = {
  label: 'How it works',
  bold: 'Plan once.',
  light: 'Live the week.',
  intro:
    'Set your ideal week in the Template. Copy it to a week, tick off what you did each day, change an amount when the day went differently, and look back over months in Summary.',
};

/** The loop, one screen of the app per step. */
export const loop = {
  steps: [
    {
      name: 'Template',
      line: 'Set your ideal week once.',
      detail: 'What you plan for each day of the week.',
      shot: template,
      alt: 'The Template: a week of practice planned in minutes for each day.',
    },
    {
      name: 'Week',
      line: 'Copy your Template to a week.',
      detail: 'Compare a week with your Template and carry a change across in either direction.',
      shot: week,
      alt: 'A week of practice: minutes per day for each category, most of them logged.',
    },
    {
      name: 'Today',
      line: 'Tick off the day.',
      detail: 'Tick off what you did and log what really happened. Past weeks stay editable.',
      shot: today,
      alt: 'Today: the day’s meals, ticked off one by one.',
    },
    {
      name: 'Overview',
      line: 'One week’s plan against what got done, by category.',
      shot: overview,
      alt: 'Overview: each practice category’s sessions day by day, and the hours done of the hours planned.',
    },
    {
      name: 'Summary',
      line: 'See whether your weeks stay whole, with Pro.',
      detail:
        'Practice, Mufreso and Supplements over the months, each against your plan. Silence’s Summary is free.',
      shot: summary,
      alt: 'Summary: the share of planned practice sessions done in the last month, as a line over the weeks.',
    },
  ],
  after: 'Write your ideal week down once. Improve it a little every week.',
};

/** What goes in a week: the three pillars, each with what the app does for it. */
export const pillars = {
  title: 'Three pillars',
  items: [
    {
      name: 'Silence',
      line: 'Sit in silence with others.',
      points: [
        'The Silence tab shows how many people are sitting right now: a number, and a dot for each person.',
        'No names, no chat, no streaks.',
        'Sit with an open end, for 15 to 60 minutes, or for a length of your own up to three hours, then log the minutes to your week.',
      ],
      shot: silenceRoom,
      alt: 'The Silence tab: 64 people in practice now, a dot for each of them.',
    },
    {
      name: 'Practice',
      line: 'Strength, Cardio, Mobility, Recovery and Discipline, in minutes.',
      points: [
        'Build routines from a built-in list of exercises or your own.',
        'Sets with weight and reps, timed holds, stretches for each side, and flows of poses in rounds.',
        'An optional rest timer, and an estimate of how long a session will take.',
        'A running session stays in view while you use the rest of the app.',
        'When you finish, compare the session with its routine and take what changed into next time.',
      ],
      shot: routine,
      alt: 'A strength routine: each exercise with its sets, weight, reps and rest.',
    },
    {
      name: 'Mufreso',
      line: 'Muesli, Smoothie and Meals, every ingredient in grams.',
      points: [
        'Mufreso stands for Muesli, Freezer, Smoothie, Onepot: food stored dry or frozen and put together in minutes.',
        'Supplements by the piece, additions by the gram.',
      ],
      shot: mufresoWeek,
      alt: 'A week of Mufreso: supplements by the piece and muesli by the gram, day by day.',
    },
  ],
  foot: 'The eleven categories are fixed. You choose what goes in them.',
};
