// The words of the Mufreso page, from Phil's design in Paper.
import kitchenPhone from '../assets/home/kitchen-phone.jpg';
import kitchen from '../assets/home/kitchen.jpg';
import mufresoWeek from '../assets/screens/mufreso-week.png';
import { idealWeek, mufresoIdea, type IdeaCopy } from './ideas';
import { page as inDepth } from './mufreso-in-depth';

export const page: IdeaCopy = {
  meta: {
    title: 'Mufreso: Wholeness Board',
    description:
      'Eat well for life, in a world built against it. Mufreso is an ingredient-based nutrition system: you stock good ingredients, add liquid, and eat.',
  },
  idea: mufresoIdea,
  title: { bold: 'Eat well for life.', light: 'In a world built against it.' },
  intro:
    'Mufreso is an ingredient-based nutrition system. You stock good ingredients, add liquid, and eat.',
  app: {
    bold: 'Plan it once. Then\u00a0just tick it\u00a0off.',
    text: 'In the app, food has its own week. The Mufreso tab follows the order the day eats: Supplements, Additions, Muesli, Smoothie, Meals. Meals holds the one-pot and other main meals.',
    shot: mufresoWeek,
    alt: 'A week of Mufreso: supplements by the piece and muesli by the gram, day by day.',
  },
  deep: {
    page: inDepth,
    line: 'How I stopped wondering every day what to eat.',
    wide: kitchen,
    phone: kitchenPhone,
    alt: 'Phil in his kitchen, on a stool in front of the window, with a bowl in his hands.',
  },
  next: { label: 'What brings it together', to: idealWeek },
};

export const waits = {
  title: 'Good food that\u00a0waits for\u00a0you.',
  quiet: 'Fresh food spoils. You feel wasteful, and at some point you stop buying it.',
  clear:
    'Here, dry ingredients go into jars. Fruit, vegetables and herbs go into the freezer. They simply wait until you need them.',
  quote: '“I’ve barely thrown any food away over the past few years.”',
  /** The picture is made, not a photo of Phil's own freezer, so nothing here says that it is. */
  alt: 'A freezer drawer from above, full of frozen mango, berries, apple, vegetables and herbs in clear boxes.',
};

export const wondering = {
  title: 'No more wondering what to cook.',
  quiet: 'After a long day, the easy choice wins.',
  clear:
    'So don’t ask what to cook. Ask what you want to have. The ingredients are already there, and the meals form from them.',
};

export const skills = {
  title: 'Real meals without cooking skills.',
  light: 'If you can boil water and cut an apple,',
  bold: 'you can do this.',
};

export const healthy = {
  bold: 'One of the healthiest ways to eat.',
  light: 'And one of the\u00a0easiest to\u00a0keep\u00a0up.',
  quiet:
    'Usually, better food means more work. Here, one more ingredient costs almost no extra effort, because everything is already waiting.',
  clear:
    'That’s how 28 ingredients fit into one of my pots, and more than forty into a single day.',
};

export const roomFor = {
  title: 'Room for friends and gummy bears.',
  points: [
    {
      title: 'See your friends',
      text: 'Have your muesli and your smoothie, and skip the one-pot.',
    },
    {
      title: 'Keep the sweets',
      text: '80% Mufreso, 20% gummy bears, potato chips and chocolate bars.',
    },
    {
      title: 'Change it anytime',
      text: 'Your ingredients will change over the years. The system stays.',
    },
  ],
};

export const handful = {
  title: 'A handful of ingredients is enough to start.',
  points: [
    { title: 'First', text: 'Start with one meal, for example muesli.' },
    {
      title: 'Then',
      text: 'Set up your jars and your freezer. This takes the most effort, and some basic cutting.',
    },
    {
      title: 'After that',
      text: 'It runs. On the weekend I refill what is empty, in 30 to 60 minutes.',
    },
  ],
};
