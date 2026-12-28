// The words of the Silence Athlete in depth. Phil speaks here himself. A paragraph may hold <b>.
import roomSit from '../assets/room-sit.jpg';
import roomTrain from '../assets/room-train.jpg';
import type { DeepCopy } from './ideas';
import { mufresoIdea, silenceAthlete } from './ideas';

export const page: DeepCopy = {
  meta: {
    title: 'I don’t max out. I tune. Wholeness Board',
    description:
      'The Silence Athlete in depth: what wholeness means for Phil in a fast world, with Silence at the center, five pillars around it and a room of twenty square meters.',
  },
  idea: silenceAthlete,
  title: { bold: 'I don’t max out.', light: 'I tune.' },
  by: 'By Phil, 5 minutes to read',
  question: 'What does wholeness mean for you?',
  opening:
    'This is my own answer. It came out of years of Silence practice: small counterbalances in how I move, eat, rest, work and train. Over time they added up to a way of living. I call it the Silence Athlete.',
  end: { bold: 'Start with Silence. Ask the question.', light: 'And trust what emerges.' },
  next: { label: 'Next, in depth', to: mufresoIdea, href: '/method/mufreso/in-depth/' },
};

export const world = {
  id: 'fast-world',
  short: 'Stay whole',
  title: 'Stay whole in\u00a0a\u00a0fast\u00a0world',
  before: [
    'We live in a Modern Accelerated Society, MAS for short. It has to keep speeding up just to keep itself alive. The idea of social acceleration comes from the sociologist Hartmut Rosa.',
    'MAS has shaped us since birth, around the clock, and with AI it moves faster than ever. Almost everything around us now works against body and mind.',
  ],
  after: [
    'MAS reshapes how we eat, move, sleep, work and relate to each other. So it needs an equally deep response: not just a new workout plan, but a new way of orienting your life.',
  ],
};

/** Large, on the lines that speed up. */
export const pulls = [
  { bold: 'Ultra-processed food', light: 'everywhere' },
  { bold: 'A life', light: 'that needs no movement' },
  { bold: 'A fight', light: 'for your attention' },
  { bold: 'A 24/7 pace', light: 'with no room to recover' },
];

export const answers = {
  id: 'two-answers',
  short: 'The whole, not pieces',
  title: 'Get the whole, not just pieces',
  before: [
    'Our society has two big answers to this. The first is the health system, one of the greatest accomplishments in human history. When something acute happens, a crash, a fracture, an infection, it saves your life. We need it. But it cannot keep you whole over a lifetime.',
    'The second is the wellness market: gyms, yoga studios, diet plans, tracking apps. Each one has its own narrow goal. Slowly, your body becomes fragmented.',
  ],
  after: [
    'Both miss the proactive, preventive influence of Silence. That is where the Silence Athlete begins. It doesn’t replace the other two. It takes the essentials from both and brings them together.',
    '“Athlete” doesn’t mean competing, winning medals or entertaining an audience. It means investing energy, every day, in the practices that keep you whole.',
  ],
};

export const health = { bold: 'The health system', light: 'waits until something breaks.' };
export const market = {
  bold: 'The wellness market',
  light: 'sells you pieces.',
  pieces: ['Muscle only', 'Flexibility only', 'Mind only'],
};

export const why = {
  id: 'why',
  short: 'Your own why',
  title: 'Find your own why',
  before: [
    'Everybody knows what to do. There is so much knowledge out there about the body. But no one on earth can tell you why to do it.',
  ],
  after: [
    'If you don’t get the why right, all the knowledge is useless. For me, the why comes from Silence. In Silence practice my compass recalibrates: the inner sense of direction that fits my own situation. That is why Silence sits at the center. Everything else flows from it.',
    'Silence doesn’t reject science, doctors or check-ups. It helps you see which of them serve your wholeness, and use them before something breaks.',
  ],
};

export const question = 'Why?';
/** What everybody says, over and over, behind the question. */
export const advice = [
  'Eat healthy.   Exercise regularly.   Go to bed on time.   Drink more water.   ',
  'Go to bed on time.   Move more.   Eat healthy.   Stretch every day.   Exercise regularly.   ',
];

export const dials = {
  id: 'dials',
  short: 'All five, tuned',
  title: 'Keep all five without burning out',
  before: [
    'Around Silence, five essential pillars appeared again and again: Recovery, Nutrition, Strength, Cardio and Mobility. I didn’t design them on paper, and none of them is new. What’s missing is how to hold all five together across a lifetime, without burning out on one and neglecting the others.',
    '<b>The answer: you don’t max them out. You tune them.</b>',
  ],
  after: [
    'Each specialization has its own way of breaking you. So I keep a living baseline in all five, and Silence shows me which dial to adjust next.',
    'That goes for learning, too. This month I may be researching and testing nutrition. Next month it may be recovery, while nutrition runs on autopilot.',
    'Around everything sits the Enabling Layer: cleaning, laundry, gear, research. If it breaks down, every other practice becomes harder to reach.',
  ],
};

/** Where the five dials stand: Recovery, Nutrition, Strength, Cardio, Mobility. */
export const maxed = {
  bold: 'One maxed out.',
  light: 'The other four sink.',
  sets: [0.1, 0.07, 1, 0.05, 0.12],
  alt: 'Five dials around Silence. Strength is turned all the way up, the other four are almost at zero, and the stone in the middle is cracked.',
};
export const tuned = {
  bold: 'All five tuned.',
  light: 'You stay whole.',
  sets: [0.52, 0.72, 0.58, 0.38, 0.6],
  alt: 'The same five dials, each somewhere in the middle. The stone is whole and shines.',
};

export const vessel = {
  id: 'vessel',
  short: 'Sit longer',
  title: 'A strong body lets you sit longer',
  before: [
    'In a monastery, everything supports Silence: set times to sit, healthy meals, physical work, few distractions. The monks don’t need a fitness routine. The structure keeps their bodies working.',
  ],
  after: [
    'If I only sit and neglect my body, it gets weak, stiff and exhausted, and then my Silence practice degrades too. The body is the vessel. When it is strong, flexible and well rested, I can sit longer.',
    'So strength, cardio, mobility, nutrition and recovery are not hobbies next to Silence practice. They <b>are</b> Silence practice in MAS. They replace the monastery.',
  ],
};

export const storm = { bold: 'We don’t live in monasteries.', light: 'We live in MAS.' };

export const sports = {
  id: 'sports',
  short: 'Keep your sport',
  title: 'Keep the sport you love',
  before: [
    'Most people already have a sport they love. You don’t have to give it up. Disciplines are not enemies of wholeness, they are anchors.',
    'I practice martial arts and play football from time to time. This is what they cover for me, and what they leave open.',
  ],
  after: ['Look at your own sport the same way. See what it covers, and fill in the rest.'],
};

/** How much of each pillar his two sports cover, from 0 to 1. */
export const covered = [
  { name: 'Cardio', color: 'var(--cardio)', share: 0.875, note: 'A lot' },
  { name: 'Strength', color: 'var(--strength)', share: 0.453, note: 'Some' },
  { name: 'Mobility', color: 'var(--mobility)', share: 0.266, note: 'Not fully' },
  { name: 'Recovery', color: 'var(--recovery)', share: 0, note: 'Still needs attention' },
  { name: 'Nutrition', color: 'var(--nutrition)', share: 0, note: 'Not part of any class' },
];

export const room = {
  id: 'room',
  short: 'My Wholeness Hub',
  title: 'My Wholeness Hub',
  before: [
    'To make all of this possible, I brought it as close to me as I could. My room is my Wholeness Hub: twenty square meters with a corner for Silence, a squat rack, a bench, dumbbells, an indoor bike, floor space and my bed.',
  ],
  after: [
    'Commercial gyms have 50 machines, but the human body only needs the essentials. And the room doesn’t cage me, it grounds me. How much happens in it shifts with the seasons. Some weeks I need more solitude, other weeks more community. Silence determines the ratio.',
  ],
};

export const photos = [
  { src: roomSit, alt: 'Where Phil sits: a wooden stool on a light carpet, in front of a white wall with a scroll painting.' },
  { src: roomTrain, alt: 'Where Phil trains, recovers and sleeps: a squat rack, a bench, dumbbells, an indoor bike, foam rollers and a bed.' },
];

export const facts = [
  { big: '1 to 5', line: 'steps to every practice' },
  { big: 'Zero', line: 'commute' },
  { big: 'Zero', line: 'waiting, zero membership fees' },
  { big: '24/7', line: 'open' },
];

/** How much of his practice happens in the room, from 0 to 1. */
export const seasons = {
  inside: 'In my room',
  outside: { short: 'Outside', rest: ', with people' },
  bars: [
    { name: 'Winter', inside: 0.9 },
    { name: 'Summer', inside: 0.5 },
  ],
};

export const build = { label: 'Build your own Wholeness Hub', href: '/method/wholeness-hub/' };

export const yours = {
  id: 'your-answer',
  short: 'Make it your own',
  title: 'Make it your own',
  before: [
    'None of this is a prescription. It is what emerged for me, in my situation, and it keeps evolving. Maybe you arrive at four areas, or eight. Maybe your hub is outdoors. Maybe running is your anchor.',
    'What matters is the question. For me, Silence is the only thing I’ve found that lets me ask it honestly, and actually hear the answer.',
  ],
};

export const chapters = [world, answers, why, dials, vessel, sports, room, yours];
