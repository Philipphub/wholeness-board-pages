// The words of Mufreso in depth. Phil speaks here himself. A paragraph may hold <b>.
import type { ImageMetadata } from 'astro';
import blend from '../assets/kitchen/blend.jpg';
import boil from '../assets/kitchen/boil.jpg';
import soak from '../assets/kitchen/soak.jpg';
import type { DeepCopy } from './ideas';
import { mufresoIdea, silencePractice } from './ideas';

export const page: DeepCopy = {
  meta: {
    title: 'I don’t diet. I build infrastructure that lasts. Wholeness Board',
    description:
      'Mufreso in depth: how Phil eats healthy without a diet, with a few jars, a full freezer and something liquid, so eating well stays easy for a lifetime.',
  },
  idea: mufresoIdea,
  title: { bold: 'I don’t diet.', light: 'I build infrastructure that lasts.' },
  answer: 'Eat well for life.',
  by: 'By Phil, 5 minutes to read',
  question: 'What should I eat?',
  opening:
    'Many people try one diet after another and quit each time. Mufreso is not a diet. It builds eating habits that last, because it stays easy: you stock good ingredients, add liquid, and eat.',
  intro:
    'I’ve done parts of it for more than ten years, and all of it for more than two. I no longer stand there every day wondering what to eat and how to prepare it. I only maintain the system. That’s a huge relief for my mind.',
  end: { bold: 'Eat well', light: 'for life.' },
  next: { label: 'Next, in depth', to: silencePractice, href: '/method/silence-practice/in-depth/' },
};

export const problem = {
  id: 'problem',
  short: 'Eat well',
  title: 'Eat well in a world built against it',
  before: [
    'We live in a modern world that is out of sync with our natural eating habits. Unhealthy foods are not only common, they’re almost encouraged. That pressure is almost invisible, and it pushes us toward poor eating habits without us even realizing it.',
  ],
  after: [
    'Everyone knows what healthy eating looks like. It still breaks, always in the same places. Fresh food spoils. Every meal is a decision. And cooking is effort when you’re tired.',
    'None of that is missing knowledge. The system around our food fails. Mufreso is my response to that.',
  ],
};

/** The day wears the good intention down: each line fainter than the one before. */
export const day = [
  { time: '8 am', thought: 'Today I’ll eat well.' },
  { time: '1 pm', thought: 'Something quick.' },
  { time: '8 pm', thought: 'Whatever is easiest.' },
];

export const ingredients = {
  id: 'ingredients',
  short: 'No more wondering',
  title: 'No more wondering what to cook',
  before: [
    'Most of us ask: what meal should I cook today? I flip that thinking around and start with the ingredients. The system takes care of them and forms the meals.',
  ],
  after: [
    'You can add almost any ingredient you want. Mine are in constant change, and yours will look different from mine.',
  ],
};

export const jars = {
  bold: 'Don’t ask what to cook.',
  light: 'Ask what you want to have.',
  alt: {
    muesli: 'A glass jar of muesli',
    shiitake: 'A glass jar of dried shiitake mushrooms',
    lentils: 'A glass jar of mixed lentils',
    seeds: 'A glass jar of mixed seeds',
  },
};

export const storage = {
  id: 'storage',
  short: 'Food that waits for you',
  title: 'Good food that\u00a0waits\u00a0for\u00a0you',
  before: [
    'The dry ingredients go into jars. Fruit, vegetables and herbs go into the freezer, right after grocery shopping. After that, nothing forces you to use them quickly.',
  ],
  after: [
    'You might know the situation: you go on holiday, the fridge is still full, and you don’t know what to do with it. That can become very stressful. A freezer and a few jars simply wait until you’re back.',
    'Because of this, I’ve barely thrown any food away over the past few years.',
  ],
};

export const freezer = {
  bold: 'If the freezer\nis empty,',
  light: 'the system breaks.',
  alt: 'A freezer drawer from above, full of frozen mango, berries, apple, vegetables and herbs in clear boxes.',
};

export const liquid = {
  id: 'liquid',
  short: 'Real meals',
  title: 'Real meals without cooking skills',
  before: [
    'Muesli, smoothie and one-pot have one thing in common: they are all liquid-based. So you put ingredients together instead of doing complex cooking. And there is one for each part of the day.',
  ],
  after: [
    'You don’t need cooking skills or a lot of pans, bowls and plates. If you can boil water and cut an apple, you can do this. Afterwards, most of the tools only need a quick rinse.',
  ],
};

export const meals: { verb: string; line: string; src: ImageMetadata; alt: string }[] = [
  {
    verb: 'Soak.',
    line: 'Muesli, in the morning',
    src: soak,
    alt: 'A steel bowl of muesli, soaked, with small pieces of fruit.',
  },
  {
    verb: 'Blend.',
    line: 'Smoothie, through the day',
    src: blend,
    alt: 'A blender full of pink smoothie in Phil’s kitchen, under a shelf of labeled jars.',
  },
  {
    verb: 'Boil.',
    line: 'One-pot, in the evening',
    src: boil,
    alt: 'A pot on the stove, full of zucchini, green vegetables and herbs.',
  },
];

export const system = {
  id: 'one-system',
  short: 'One system that lasts',
  title: 'Four simple parts, one system that lasts',
  before: [
    'None of this is new. On its own, each part is pretty ordinary. But when you combine them, you get one seamless setup. I took the first letters and put them together: <b>Mu</b>esli, <b>Fre</b>ezer, <b>S</b>moothie, <b>O</b>ne-pot.',
  ],
  after: [
    'Take one away, and it stops working. With liquid alone, you live on smoothies. With a full freezer alone, the food is forgotten. Together, they keep each other going.',
  ],
};

/** Phil's own drawing of the method, from left to right. */
export const flow = {
  ingredients: { title: 'Ingredient-based', dry: 'Dry ingredients', fruit: 'Fruit', vegetables: 'Vegetables' },
  storage: { title: 'Convenient storage', jars: 'Jars', freezer: 'Freezer' },
  meals: { title: 'Liquid-based', muesli: 'Muesli', smoothie: 'Smoothie', onePot: 'One-pot' },
};

export const onePot = {
  id: 'one-pot',
  short: 'Better, not more work',
  title: 'Eat better without\u00a0more\u00a0work',
  before: [
    'When everything is already waiting, dried or frozen, one more ingredient costs almost no extra effort. So over time, my meals kept growing. This is what one evening can look like for me now.',
  ],
  after: [
    'You don’t start here, and you don’t need all of this to eat well. Start with a handful. Once that runs by itself, add the next one.',
    'My smoothie adds twelve more, from blueberries and kiwi to hemp seeds and matcha. Together with the muesli, that makes more than forty different ingredients in a single day.',
    '<b>These are the healthiest meals I know.</b> What makes them powerful is the repetition: muesli in the morning, smoothie through the day, one-pot in the evening, week after week, for years.',
  ],
};

/** Everything in it. The headline counts them, so the number is always right. The order is free: this one
    lets the rows on the page narrow evenly, so change the rows there too. */
export const inThePot = [
  'Avocado oil',
  'Mu-err mushrooms',
  'Thai basil',
  'Wakame',
  'Ginger',
  'Bell pepper',
  'Thyme',
  'Garlic',
  'Apple cider vinegar',
  'Zucchini',
  'Red perilla',
  'Tofu',
  'Kale',
  'Cilantro',
  'Rosemary',
  'Cloves',
  'Shiitake',
  'Lentils',
  'Quinoa',
  'Turmeric',
  'Cinnamon',
  'Marjoram',
  'Oregano',
  'Broccoli',
  'Doenjang',
  'Egg',
  'Black pepper',
  'Olive oil',
];
export const pot = {
  bold: 'One pot.',
  light: `${inThePot.length} ingredients.`,
  alt: 'Phil’s one-pot from above: tofu, lentils, mushrooms and vegetables, with a heap of fresh Thai basil and red perilla on top.',
};

export const restocking = {
  id: 'restocking',
  short: 'One hour on the weekend',
  title: 'One hour on the\u00a0weekend keeps\u00a0it\u00a0running',
  before: [
    'The beginning takes the most effort: you find your ingredients and set up your jars and containers. Once everything is in place, it runs. On the weekend I refill what is empty. That takes me thirty minutes to an hour.',
    'The one skill you need is some basic cutting, for the fruit that goes into the freezer. That’s it.',
  ],
  after: [
    'When something is methodical and repetitive, it becomes easier to stick with. I see it as a practice, like a workout or sitting in Silence. You get a little better each time you do it.',
  ],
};

export const restock = {
  bold: 'It doesn’t need motivation.',
  light: 'Just cutting and restocking.',
  alt: 'Phil’s hands cut an apple into pieces on a wooden board, next to pears and an avocado.',
};

export const twenty = {
  id: 'other-twenty',
  short: 'Friends and gummy bears',
  title: 'Room for friends and\u00a0gummy\u00a0bears',
  before: [
    'You don’t have to do everything. If you meet a friend in the evening, have your muesli and your smoothie, and skip the one-pot. Your ingredients will change over the years, too. The system stays.',
  ],
  after: [
    'That’s totally fine for me, as long as it stays the minority. And when I’m with other people, at Christmas for example, I don’t feel guilty or off balance.',
  ],
};

export const shares = {
  most: { share: '80%', what: 'Muesli, smoothie, one-pot' },
  rest: { share: '20%', what: ['Gummy bears,', 'potato chips,', 'chocolate bars'] },
};

export const story = {
  id: 'story',
  short: 'One piece at a time',
  title: 'Build it one\u00a0piece at\u00a0a\u00a0time',
  before: [
    'The pieces came together gradually, one by one. Muesli came first, more than ten years ago, then the smoothie, then a freezer of its own. The one-pot came last and made it complete. Silence played a crucial role in this. It led me to discover the method.',
  ],
  after: [
    'I understand if this looks like a technical process. But it’s not about throwing out traditions or replacing the warmth of a family dinner. It’s a tool to balance things out, and a reliable foundation in a world that pushes the other way.',
    '<b>Silence practice, the Silence Athlete and Mufreso belong together. Each one is strong on its own. Together, they are the best way I know to stay whole.</b>',
  ],
};

export const breakfast = {
  bold: 'The world is chaotic.',
  light: 'Breakfast is ready.',
  alt: 'Phil sits in his small kitchen in front of the window, with a steel bowl in his hands.',
};

export const note = {
  title: 'Before you start',
  text: 'This is how I eat, not medical or dietary advice. If you have a condition or an allergy, or if food is a difficult subject for you, talk to a professional first.',
};

export const chapters = [problem, ingredients, storage, liquid, system, onePot, restocking, twenty, story];
