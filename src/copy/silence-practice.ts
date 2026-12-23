// The words of the Silence practice page, from docs/method/radiance-of-silence.md in the app repo.
import stoolPhone from '../assets/home/stool-phone.jpg';
import stool from '../assets/home/stool.jpg';
import { sitting } from './how';
import { silenceAthlete, type IdeaCopy } from './ideas';
import { page as inDepth } from './silence-practice-in-depth';

export const page: IdeaCopy = {
  meta: {
    title: 'Silence practice: Wholeness Board',
    description:
      'The Radiance of Silence: regularly exposing yourself to Silence with total freedom. No technique required, no state to reach.',
  },
  name: { bold: 'The Radiance of Silence', light: 'Silence practice' },
  intro:
    'Regularly exposing yourself to Silence with total freedom, with no technique required and no state to reach, and trusting Silence to do the work.',
  before: [
    {
      id: 'practice',
      title: 'The phenomenon and the practice',
      text: [
        'The Radiance of Silence is the phenomenon: Silence as a radiant, active intelligence, not an empty void.',
        'Silence practice is the daily action: “I practice Silence”, rather than “I meditate”.',
      ],
    },
    {
      id: 'problem',
      title: 'The problem',
      text: [
        'The meditation world sells an endless supply of techniques, and with each one comes doubt: am I doing this right? The search for peace becomes a pressure to perform peace.',
      ],
    },
    {
      id: 'total-freedom',
      title: 'Total freedom',
      text: [
        'In a session, whatever is easiest for the mind, you let it do, moment for moment, the whole session, no exception.',
        'If it wants to think, let it think. If it wants a technique, let it use the technique. If it wants to feel, let it feel. If it feels nothing, that’s fine too.',
      ],
    },
  ],
  after: [
    {
      id: 'why-it-works',
      title: 'Why it works',
      text: [
        'Silence does not need a still mind to do its work. Whatever the mind does, the Radiance of Silence shines on it. Because you bring today’s mind as it is, the practice updates itself as your life changes.',
      ],
    },
    {
      id: 'compass',
      title: 'The Compass',
      text: [
        'The Compass of Silence is the inborn capacity for intuition. Over time it recalibrates, and small counterbalances appear in daily life. They seem small, but over weeks and months they change habits, reactions and decisions.',
      ],
    },
    {
      id: 'vessel',
      title: 'The vessel',
      text: [
        'The vessel is what reliably brings you to practice: space, posture, schedule. A dedicated space helps, but starting on a couch is fine. There is no required posture. Start small and slowly lengthen sessions.',
      ],
    },
    {
      id: 'container',
      title: 'Your own container',
      text: [
        'Traditions are containers built around Silence for their own time and society. Everyone now lives in their own micro-world. So you build your own container around Silence.',
      ],
    },
  ],
  not: [
    'A meditation technique',
    'An attempt to still the mind',
    'A rejection of traditions',
    'A quick fix',
    'A performance',
    'Therapy or treatment',
  ],
  app: {
    light: 'you sit with others.',
    text: 'Silence has its own tab: a number, and a dot for each person in practice now. No names, no chat, no streaks.',
    ...sitting,
  },
  deep: {
    page: inDepth,
    wide: stool,
    phone: stoolPhone,
    alt: 'The wooden stool Phil sits on, on a light rug in front of a bare wall.',
  },
  next: { label: 'Next idea', to: silenceAthlete },
};

/** Stays on every page about the practice. */
export const safety = {
  title: 'Before you start',
  text: 'This is a philosophy for maintaining wholeness, not medical advice and not a treatment for mental illness, trauma or acute distress. If you feel overwhelmed, dissociated or deeply unsettled, seek professional support first.',
};

export const room = ['You bring nothing in.', 'Instead you simply arrive.'];
