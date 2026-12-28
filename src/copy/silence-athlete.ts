// The words of the Silence Athlete page, from Phil's design in Paper.
import trainingPhone from '../assets/home/training-phone.jpg';
import training from '../assets/home/training.jpg';
import overview from '../assets/screens/overview.png';
import mobility from '../assets/screens/session-mobility.png';
import recovery from '../assets/screens/session-recovery.png';
import strength from '../assets/screens/session-strength.png';
import { athlete } from './home';
import { mufresoIdea, silenceAthlete, wholenessHub, type IdeaCopy } from './ideas';
import { covered as shares, page as inDepth } from './silence-athlete-in-depth';

export const page: IdeaCopy = {
  meta: {
    title: 'The Silence Athlete: Wholeness Board',
    description:
      'What your body really needs. The essentials, for life: strength, cardio, mobility, recovery and good food, with Silence at the center.',
  },
  idea: silenceAthlete,
  title: { bold: 'What your body really needs.', light: 'The essentials,\nfor life.' },
  intro: 'Strength, cardio, mobility, recovery and good food. With Silence at the center.',
  app: {
    bold: 'In the app,',
    light: 'you see the balance.',
    text: 'Practice holds Recovery, Strength, Cardio and Mobility, and Discipline for the sports you love. Mufreso is Nutrition. Summary shows the balance over time, which is where tuning the dials happens. Summary is part of Pro. For Silence it’s free.',
    shot: overview,
    alt: 'Overview: each practice category’s sessions day by day, and the hours done of the hours planned.',
  },
  deep: {
    page: inDepth,
    line: 'How I keep all five going in 20 square meters.',
    wide: training,
    phone: trainingPhone,
    alt: 'The corner of Phil’s room where he trains: a rack, a bench and an indoor bike, right beside the bed.',
  },
  next: { label: 'Next idea', to: mufresoIdea },
};

export const choose = {
  title: 'You no longer have to choose.',
  quiet:
    'Modern society quietly forces you to choose: you can be productive, or fit, or calm—but almost never whole.',
  clear:
    'The Silence Athlete brings them back together, with Silence at the center, before something breaks.',
  points: [
    {
      title: 'The world speeds up',
      text: 'We live in a Modern Accelerated Society, MAS for short. It has to keep speeding up just to keep itself alive.',
    },
    {
      title: 'The health system waits',
      text: 'It is brilliant at saving your life in an acute crisis. We need it. But it waits until something breaks.',
    },
    {
      title: 'The market sells pieces',
      text: 'Wellness comes as a program for muscle only, a course for flexibility only, an app for the mind only.',
    },
  ],
  note: 'MAS works against body and mind: ultra-processed food everywhere, a life that needs no movement, a fight for your attention, a 24/7 pace with no room to recover. The idea of social acceleration comes from the sociologist Hartmut Rosa.',
};

export const know = {
  title: 'Know what your body needs now.',
  quiet:
    'Everybody knows what to do: eat healthy, exercise regularly, go to bed on time. But no one on earth can tell you why to do it.',
  clear:
    'In Silence practice your inner compass recalibrates. It shows you the why in your own situation, and where your energy belongs.',
  lines: [
    { light: 'This month,', bold: 'more nutrition.' },
    { light: 'Next month,', bold: 'more recovery.' },
    { light: 'Some weeks,', bold: 'more solitude.' },
    { light: 'Other weeks,', bold: 'more community.' },
  ],
};

export const tuning = {
  ...athlete.tuning,
  meaning:
    'That is what “athlete” means here: investing energy, every day, in the practices that keep you whole.',
  layers: [
    { title: 'At the core, Silence', text: 'It shows you which dial to adjust next.' },
    {
      title: 'Around it, five essential pillars',
      text: 'Recovery, Nutrition, Strength, Cardio and Mobility.',
    },
    {
      title: 'Around everything, the Enabling Layer',
      text: 'Cleaning, laundry, gear, research: the systems that reduce friction.',
    },
  ],
};

export const monastery = {
  title: 'A strong body lets you sit longer in Silence.',
  text: [
    'In a monastery, everything supports Silence. But we don’t live in monasteries. We live in MAS. So strength, cardio, mobility, nutrition and recovery are not hobbies next to Silence practice. They ',
    'are',
    ' Silence practice in MAS.',
  ],
};

export const sport = {
  title: 'Keep the sport you\u00a0love.',
  quiet:
    'Martial arts, football, climbing, dancing: you don’t have to give them up. Disciplines are not enemies of wholeness. They are anchors.',
  clear: 'See what your sport covers, and fill in the rest.',
  covers: 'What martial arts and football cover for me',
  shares,
};

export const life = {
  title: 'It fits the life you have.',
  quiet: '“How on earth can I do all this?”',
  clear:
    'In small pieces. This is my ideal week right now, in minutes. Most sessions take 10 to 45 minutes.',
  fifth: {
    row: 'Nutrition',
    color: 'var(--nutrition)',
    long: 'The fifth pillar has its own method: Mufreso',
    short: 'Its own method: Mufreso',
    href: mufresoIdea.href,
  },
  points: [
    {
      title: 'It moves with the seasons',
      text: 'In winter, most of it happens in my room. In summer, half of it moves outside, with people.',
    },
    {
      title: 'One room is enough',
      text: 'Mine has 20 square meters. Every practice is one to five steps away.',
      more: { label: 'Build your own Wholeness Hub', href: wholenessHub.href },
    },
    {
      title: 'Start with Silence',
      text: 'You don’t need all of this to begin. And your week may look different from mine.',
    },
  ],
};

export const safety = {
  title: 'Before you start',
  text: 'The Silence Athlete doesn’t replace medicine.\nIt works alongside it, including preventive check-ups.',
};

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
