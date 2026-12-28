// The words of the Silence practice page, from Phil's design in Paper.
import stoolPhone from '../assets/home/stool-phone.jpg';
import stool from '../assets/home/stool.jpg';
import { sitting } from './how';
import { silenceAthlete, silencePractice, type IdeaCopy } from './ideas';
import { page as inDepth } from './silence-practice-in-depth';

export const page: IdeaCopy = {
  meta: {
    title: 'Silence practice: Wholeness Board',
    description:
      'Find your direction again, with your mind exactly as it is. You sit down, you let your mind do whatever is easiest, and Silence does the work.',
  },
  idea: silencePractice,
  title: { bold: 'Find your direction again.', light: 'With your mind exactly as it is.' },
  intro: 'You sit down. You let your mind do whatever is easiest. And Silence does the work.',
  app: {
    bold: 'In the app,',
    light: 'you sit with others.',
    text: 'Silence has its own tab: a number, and a dot for each person in practice now. No names, no chat, no streaks.',
    ...sitting,
  },
  deep: {
    page: inDepth,
    line: 'How I built a practice that has lasted more than ten years.',
    wide: stool,
    phone: stoolPhone,
    alt: 'The wooden stool Phil sits on, on a light rug in front of a bare wall.',
  },
  next: { label: 'Next idea', to: silenceAthlete },
};

export const wrong = {
  title: 'You can’t do\u00a0this\u00a0wrong.',
  quiet:
    'The meditation world sells an endless supply of techniques, and with each one comes doubt: am I doing this right?',
  clear:
    'Silence practice ends that doubt. There is nothing to perform. You sit down and open the space, and that alone is already enough.',
  points: [
    { title: 'No technique to learn', text: 'Use one if your mind wants to. You don’t need one.' },
    {
      title: 'No posture to master',
      text: 'A couch, a stool, a cushion. You can even practice while you walk.',
    },
    { title: 'No state to reach', text: 'Thinking is fine. Feeling nothing is fine too.' },
  ],
};

export const free = {
  title: 'Your mind is totally free.',
  quiet: 'You might arrive with racing thoughts, anxieties or a long to-do list. That is 100% fine.',
  clear:
    'Whatever is easiest for your mind, let it do it. Moment for moment, the entire session, no exception.',
  lines: [
    { light: 'If it wants to think,', bold: 'let it think.' },
    { light: 'If it wants a technique,', bold: 'let it use the technique.' },
    { light: 'If it wants to feel,', bold: 'let it feel.' },
    { light: 'If it feels nothing,', bold: 'that’s fine too.' },
  ],
};

export const radiance = {
  title: 'Silence does the\u00a0work with\u00a0you.',
  text: 'Silence is not empty. It is a radiant, active intelligence. Practicing is like stepping out into the morning sun: you receive light, warmth and energy. That is why I call it the Radiance of Silence.',
};

export const compass = {
  bold: 'Small choices change.',
  light: 'Then your life does.',
  quiet:
    'We are all born with a quiet inner knowing that steers us to what is good for us. I call it the Compass of Silence. But in our Modern Accelerated Society, MAS for short, its needle spins.',
  clear:
    'When you practice, it finds north again. You see it in small choices first. Over weeks and months, they change your habits, your reactions and your decisions.',
  more: { label: 'More about MAS', href: `${silenceAthlete.href}#mas` },
};

export const start = {
  bold: 'Ten minutes and a couch',
  light: 'are enough to start.',
  clear:
    'I started on a couch. More than ten years and 476 live sessions later, I still arrive the same way: with my mind just how it is.',
  steps: [
    {
      when: 'Today',
      title: 'Ten minutes',
      text: 'Sit on whatever you have at home. Keep your body mostly still. That’s all.',
      share: 1 / 6,
    },
    {
      when: 'Then',
      title: 'A fixed place in your week',
      text: 'Give it a time you can keep, and slowly sit a little longer.',
      share: 1 / 2,
    },
    {
      when: 'With time',
      title: 'Your own corner',
      text: 'Mine is a stool. I sit there three hours live each week, plus 15 minutes on the other four mornings.',
      share: 1,
    },
  ],
  after:
    'You don’t have to copy mine. Build your own container around Silence, one that fits your life.',
};

/** Stays on every page about the practice. */
export const safety = {
  title: 'Before you start',
  text: 'This is a philosophy for maintaining wholeness, not medical advice and not a treatment for mental illness, trauma or acute distress. If you feel overwhelmed, dissociated or deeply unsettled, seek professional support first.',
};

export const room = ['You bring nothing in.', 'Instead you simply arrive.'];
