// The words of the Mufreso page, from docs/method/mufreso.md in the app repo. The name, spelled
// out part by part, is in home.ts: the homepage shows it too.
import kitchenPhone from '../assets/home/kitchen-phone.jpg';
import kitchen from '../assets/home/kitchen.jpg';
import mufresoWeek from '../assets/screens/mufreso-week.png';
import { idealWeek, type IdeaCopy } from './ideas';
import { page as inDepth } from './mufreso-in-depth';

export const page: IdeaCopy = {
  meta: {
    title: 'Mufreso: Wholeness Board',
    description:
      'Muesli, Freezer, Smoothie, One-pot: healthy eating as a stocked system, so eating well needs no daily decision, no spoiled food and no cooking skill.',
  },
  name: { bold: 'Mufreso', light: 'Eat healthy for a lifetime.' },
  intro:
    'Many people try one diet after another and quit each time. Mufreso is not a diet. It builds eating habits that last, because it stays easy: you stock good ingredients, add liquid, and eat.',
  before: [
    {
      id: 'why',
      title: 'Why it exists',
      text: [
        'Everyone knows roughly what healthy eating looks like. Most people still fail to eat well for years, because of three failure points that have nothing to do with knowledge.',
        {
          bold: 'Spoilage, then guilt, then giving up.',
          rest: 'Fresh food rots in the fridge, you feel wasteful, you stop buying it.',
        },
        {
          bold: '“What should I eat?”',
          rest: 'Every meal is a decision. After a long day, the easy choice wins.',
        },
        {
          bold: 'Cooking is effort.',
          rest: 'When you are tired, the friction is too high and you skip it.',
        },
        'These are system failures. Mufreso exists to remove all three.',
      ],
    },
  ],
  picture: { id: 'name', title: 'The name' },
  after: [
    {
      id: 'ingredients',
      title: 'Ingredients, not meals',
      text: [
        'Keep a stock of modular ingredients and put meals together from it. The question changes from “what shall I cook?” to “what do I put together today?”',
      ],
    },
    {
      id: 'shelf',
      title: 'The infinite shelf',
      text: [
        'Oats, nuts, seeds, lentils, frozen fruit and vegetables. Almost nothing spoils, and everything is always ready.',
      ],
    },
    {
      id: 'liquid',
      title: 'Just add liquid',
      text: [
        'Soak, blend or boil. No frying, no complex technique. If you can boil water and cut an apple, you can do this. Each principle alone fails; together they close the loop.',
      ],
    },
    {
      id: 'compound',
      title: 'Unlock and compound',
      text: [
        'Liquid unlocks the stored ingredients. Because the stock is varied, many ingredients compound into one vessel: one smoothie or one pot can hold many different plants.',
      ],
    },
    {
      id: 'story',
      title: 'How it grew',
      text: [
        'Piece by piece, over more than a decade of daily use. Muesli came first, in 2013 or earlier, then the smoothie in 2015 and the one-pot around late 2024. Your ingredients will change over the years. The system stays.',
      ],
    },
  ],
  not: ['A diet', 'A meal plan', 'A calorie target', 'Willpower', 'All or nothing'],
  app: {
    light: 'food has its own week.',
    text: 'The Mufreso tab follows the order the day eats: Supplements, Additions, Muesli, Smoothie, Meals. Meals holds the one-pot and other main meals.',
    shot: mufresoWeek,
    alt: 'A week of Mufreso: supplements by the piece and muesli by the gram, day by day.',
  },
  deep: {
    page: inDepth,
    wide: kitchen,
    phone: kitchenPhone,
    alt: 'Phil in his kitchen, on a stool in front of the window, with a bowl in his hands.',
  },
  next: { label: 'What brings it together', to: idealWeek },
};

export const quote = ['If the freezer is empty,', 'the system breaks.'];
