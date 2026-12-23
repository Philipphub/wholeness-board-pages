// The words of the Silence Athlete page, from docs/method/silence-athlete.md in the app repo.
import trainingPhone from '../assets/home/training-phone.jpg';
import training from '../assets/home/training.jpg';
import overview from '../assets/screens/overview.png';
import mobility from '../assets/screens/session-mobility.png';
import recovery from '../assets/screens/session-recovery.png';
import strength from '../assets/screens/session-strength.png';
import { mufresoIdea, type IdeaCopy } from './ideas';
import { page as inDepth } from './silence-athlete-in-depth';

export const page: IdeaCopy = {
  meta: {
    title: 'The Silence Athlete: Wholeness Board',
    description:
      'Silence at the center, a few essential body practices around it, each one tuned rather than maxed out. A way to stay whole for a lifetime.',
  },
  name: { bold: 'The Silence Athlete' },
  intro:
    'A way to stay whole for a lifetime in a fast, demanding society: Silence at the center, a few essential body practices around it, each one tuned rather than maxed out.',
  before: [
    {
      id: 'environment',
      title: 'The environment',
      text: [
        'We live in a Modern Accelerated Society (MAS) that has to keep speeding up to keep itself alive. The idea of social acceleration comes from the sociologist Hartmut Rosa.',
        'MAS works against body and mind: ultra-processed food everywhere, a convenient life that no longer needs movement, an attention economy, and a 24/7 pace that leaves little room for real recovery.',
      ],
    },
    {
      id: 'two-answers',
      title: 'Two answers, both incomplete',
      text: [
        'The health system is brilliant at saving us from acute crises, but it waits until something breaks. The wellness market sells pieces: a program for muscle only, a course for flexibility only, an app for the mind only.',
        'Both miss the proactive, preventive influence of Silence.',
      ],
    },
    {
      id: 'athlete',
      title: 'What “athlete” means',
      text: [
        'Investing energy, not competing. You consistently put energy into the practices that keep you whole: counterbalances to the pull of MAS, every day. Not medals, not performance.',
      ],
    },
  ],
  picture: { id: 'layers', title: 'Three layers' },
  after: [
    {
      id: 'dials',
      title: 'Tuning the dials',
      text: [
        'Every practice can be turned up or down. You stay engaged with all of them at an appropriate setting and keep a living baseline, instead of maxing out one and neglecting the rest.',
        'That applies to doing and to learning: this month your learning attention may be on nutrition, next month on recovery.',
      ],
    },
    {
      id: 'sports',
      title: 'Your sports are anchors',
      text: [
        'Martial arts, football, climbing, dancing: the framework doesn’t ask you to give them up. It helps you see what they cover and fill what they leave empty.',
      ],
    },
    {
      id: 'your-own',
      title: 'Not a prescription',
      text: [
        'It emerged from Phil’s practice. Someone else may land on four areas or eight, an outdoor hub, or running as their anchor.',
      ],
    },
  ],
  not: [
    'A fitness program',
    'A diet',
    'An achievement system',
    'About appearance',
    'A rigid prescription',
    'A replacement for medicine',
  ],
  app: {
    light: 'you see the balance.',
    text: 'Practice holds Recovery, Strength, Cardio and Mobility, and Discipline for the sports you love. Mufreso is Nutrition. Summary shows the balance over time, which is where tuning the dials happens.',
    shot: overview,
    alt: 'Overview: each practice category’s sessions day by day, and the hours done of the hours planned.',
  },
  deep: {
    page: inDepth,
    wide: training,
    phone: trainingPhone,
    alt: 'The corner of Phil’s room where he trains: a rack, a bench and an indoor bike, right beside the bed.',
  },
  next: { label: 'Next idea', to: mufresoIdea },
};

export const quote =
  'Modern society quietly forces you to choose: you can be productive, or fit, or calm—but almost never whole.';

/** From the inside out, beside the dials. */
export const layers = [
  {
    name: 'At the core, Silence',
    text: 'It is the operating system. Everyone knows what to do. Silence helps with why, in your own situation.',
  },
  {
    name: 'Around it, five essential pillars',
    text: 'Recovery, Nutrition, Strength, Cardio and Mobility.',
  },
  {
    name: 'Around everything, the Enabling Layer',
    text: 'Cleaning, laundry, gear, research, and the systems that reduce friction.',
  },
];

/** The app guiding a session. It guides order, time and rest, and never claims to teach a move. */
export const sessions = {
  bold: 'The app guides you',
  light: 'through every session.',
  text: 'Build a routine once for Strength, Mobility or Recovery, then press Start. The app counts your holds and rests, and shows what comes next and what you did last time.',
  kinds: [
    {
      name: 'Strength',
      line: 'Tick off a set, and your rest starts counting.',
      color: 'var(--strength)',
      shot: strength,
      alt: 'A strength session: one set of back squats ticked off, and the rest before the next set counting down.',
    },
    {
      name: 'Mobility',
      line: 'Every side gets its own hold.',
      color: 'var(--mobility)',
      shot: mobility,
      alt: 'A mobility session: the hold of a hip stretch counting down for one side.',
    },
    {
      name: 'Recovery',
      line: 'Put the phone down. A sound tells you when to move on.',
      color: 'var(--recovery)',
      shot: recovery,
      alt: 'A recovery session: the second hold on the foam roller counting down.',
    },
  ],
};
