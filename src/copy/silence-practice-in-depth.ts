// The words of Silence practice in depth. Phil speaks here himself. A paragraph may hold <b> and a link.
import type { DeepCopy } from './ideas';
import { silenceAthlete, silencePractice } from './ideas';

export const page: DeepCopy = {
  meta: {
    title: 'I don’t meditate. I practice Silence. Wholeness Board',
    description:
      'Silence practice in depth: why Phil stopped looking for the right technique, what total freedom means, and how Silence does the work.',
  },
  idea: silencePractice,
  title: { bold: 'I don’t meditate.', light: 'I practice Silence.' },
  by: 'By Phil, 5 minutes to read',
  question: 'Am I doing this right?',
  opening:
    'When I started, I felt overwhelmed by how much is out there about meditation. And with every new method, the same doubt arose. Today it doesn’t even feel right to say that I meditate. I say: I practice Silence.',
  end: { bold: 'Sail, my friend,', light: 'and live the truth you discover.' },
  next: { label: 'Next, in depth', to: silenceAthlete, href: '/method/silence-athlete/in-depth/' },
};

export const marketplace = {
  id: 'marketplace',
  short: 'Stop chasing techniques',
  title: 'You can stop chasing techniques',
  before: [
    'It feels like there is a marketplace for mindfulness. And in this market, you’re sold an endless supply of techniques.',
  ],
  after: [
    'Suddenly, the search for peace becomes stressful. You feel an unspoken pressure to perform your peace, to achieve a perfect moment of zen. The one place that promised you Silence is filled with noise again.',
    'If you practice in a tradition and it helps you, that’s really great. Keep it that way. This page is for those who haven’t been able to build a lasting practice through them. Like me.',
  ],
};

/** Each one larger than the one before. */
export const doubt = [
  'Watch your breath.',
  'Repeat a mantra.',
  'Visualize your dreams.',
  'Scan your body.',
  'Why isn’t my mind quiet yet?',
];

export const radiance = {
  id: 'radiance',
  short: 'Silence does the work',
  title: 'Silence does the work with you',
  before: [
    '“Just sitting” felt a little cold to me, empty, like an act of endurance. If Silence is just an empty space, all the work falls on you. You have to be the good observer, the perfectly still one.',
  ],
  after: [
    'You are about to receive the gift of light, warmth and energy. That is why I call it the Radiance of Silence. Silence is not something passive in the background. It is a radiant, active intelligence, and it does the work with you.',
    'That makes a huge difference in how I practice. It is no longer a discipline or a performance. It is receiving.',
  ],
};

export const sunrise = {
  bold: 'It’s like stepping out',
  light: 'into the morning sun.',
  alt: 'A blue-white light rises over a dark plain of still lines.',
};

export const intersection = {
  id: 'intersection',
  short: 'A heroic act',
  title: 'Just sitting down is a heroic act',
  before: [
    'We live in a Modern Accelerated Society, MAS for short: a system that has no choice but to accelerate, just to keep itself alive. I first got this insight from the work of the sociologist Hartmut Rosa. <a href="/method/silence-athlete/in-depth/#fast-world">More about MAS</a>',
    'So when you sit in Silence, you are not just facing your own thoughts. You are facing MAS in its full force, as it lives inside you. I had to learn this the hard way. It’s like facing Goliath without knowing that it’s Goliath.',
  ],
  after: [
    'When you practice, you open up a space where these two forces can meet. I call it the Intersection of MAS and Silence. Just opening up that space is a heroic act in itself. This alone is already enough.',
    'The rest is between you and Silence. This is uncharted territory, your uncharted territory. No one has ever explored it, and no one has the authority to distort that connection.',
  ],
};

export const forces = {
  names: ['MAS', 'The Intersection', 'Silence'],
  alt: 'Wild lines run into the calm circles around a blue light, and in the middle they cross.',
};

export const freedom = {
  id: 'total-freedom',
  short: 'Total freedom',
  title: 'Total freedom',
  before: [
    'In MAS, you can go all in on control, and you should. It builds the conditions that bring you here. But when you sit down, you hand the scepter over to Silence. You don’t bring a planned technique, a method or expectations. Instead, you simply arrive, with your mind just how it is.',
    '<b>Whatever is easiest for your mind, let it do it. Moment for moment, the entire session, no exception.</b>',
  ],
  after: [
    'You might arrive with racing thoughts, anxieties or a long to-do list. That is 100% fine. My mind arrives in a similar way most of the time.',
  ],
};

export const letting = [
  { light: 'If it wants to think,', bold: 'let it think.' },
  { light: 'If it wants a technique,', bold: 'let it use the technique.' },
  { light: 'If it wants to feel,', bold: 'let it feel.' },
  { light: 'If it feels nothing,', bold: 'that’s fine too.' },
];

export const clouds = {
  id: 'clouds',
  short: 'No still mind needed',
  title: 'You don’t need a still mind',
  before: [
    'When you try to mold your mind to some goal or state, you create clouds. They block the Radiance of Silence. The more control you try to assert, the cloudier it gets. Sometimes it even starts to rain and thunder, and leaves you frustrated and disappointed. That happened to me, too many times already.',
  ],
  after: [
    'Silence does not need a still mind. Even if you spend the entire time thinking or feeling lost, it is doing its work without you even realizing it. And if you feel an impulse to use a technique, that’s fine. This is Silence and you, exploring the waters.',
    '<b>So, am I doing this right? No one knows. Only Silence knows.</b>',
  ],
};

export const force = {
  bold: 'Force it,',
  light: 'and clouds move in.',
  alt: 'Dark clouds in front of the blue light.',
};
export const letBe = {
  bold: 'Let it be,',
  light: 'and Silence shines.',
  alt: 'The same light without the clouds.',
};

export const compass = {
  id: 'compass',
  short: 'Find your direction',
  title: 'Find your direction again',
  before: [
    'I believe that we are all born with a perfect instrument of guidance: the quiet inner knowing that steers us to the things that are good for us. I call it the Compass of Silence.',
    'In MAS, it is constantly disrupted. The needle spins wildly and pulls us in many unwanted directions. When you practice Silence, it gradually realigns with its true north: the Radiance of Silence.',
  ],
  after: [
    'Back in daily life, this shows in small counterbalances. They are not just good habits you’ve learned. They come from Silence directly, not from a guru, a book or an app.',
    'They seem small, and at first you might not even notice them. But over weeks and months, thousands of these tiny choices carve a new path through your life. They change your habits, your reactions, your decisions, one counterbalance at a time.',
    'For me, they added up to a way of living. <a href="/method/silence-athlete/">I call it the Silence Athlete</a>',
  ],
};

export const north = {
  bold: 'In MAS, the needle spins.',
  light: 'In Silence, it finds north again.',
  alt: 'The upper half of a compass. Faint needles point in every direction, and one bright needle points up to the blue light.',
};

export const vessel = {
  id: 'vessel',
  short: 'A practice that lasts',
  title: 'Build a practice that lasts',
  before: [
    'To practice regularly, you need a strong vessel: a place, a posture and a schedule that reliably bring you to Silence. This is a long-term practice, not a quick-fix pill for peace and wisdom. For me, it has been more than a decade so far, and most probably it will remain a lifelong practice.',
  ],
  after: [
    'Don’t get lost in the dogma of form, like “I have to sit cross-legged.” The question is how your posture can support your own schedule. For ten minutes, cross-legged might suit you. For one hour, I switched to a stool. Keep your body mostly still, or combine the practice with walking.',
    'You can start very casually, with just ten minutes a day, and expand slowly. At some point, give it a fixed place in your week.',
  ],
};

export const facts = [
  { big: 'A couch', line: 'where I started' },
  { big: 'A stool', line: 'where I sit now' },
  { big: '3 hours', line: 'live each week, plus 15 minutes on the other four mornings' },
];

export const yours = {
  id: 'your-own-way',
  short: 'Make it fit your life',
  title: 'Make it fit your own life',
  before: [
    'The traditions I’ve come to know are a miracle, and they still shine brightly to this day. I am very grateful for them. They are containers built around Silence, each for its own time and society. But today no one has the same lifestyle as anyone else anymore. So copying and pasting them doesn’t work well.',
  ],
  after: [
    'So build your own container around Silence, one that fits your own life.',
    '<b>And don’t take my words as dogma. They are meant to be outgrown, through your own practice.</b>',
  ],
};

export const door = {
  bold: 'They led me to the doorstep.',
  light: 'I had to walk through the door myself.',
  alt: 'A dark room with one open door, and blue light falls through it onto the floor.',
};

export const chapters = [
  marketplace,
  radiance,
  intersection,
  freedom,
  clouds,
  compass,
  vessel,
  yours,
];
