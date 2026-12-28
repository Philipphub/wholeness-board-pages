// The ideas Wholeness Board is built on, by the names the site gives them. The homepage, the Method
// page and the footer share them. All words on this site come from Phil's design in Paper.
//
// The sphere is wholeness: it opens and closes the site, because it is already in everyone. The
// three stones are what you practice. Your ideal week gives it a time and is always drawn as a
// week. The Wholeness Hub gives it a place and is always drawn as a room.
//
// Each of the five has a page of its own. Its words are in the file of the same name beside this
// one, in the shape of IdeaCopy.
import type { ImageMetadata } from 'astro';
import athlete from '../assets/art/athlete.webp';
import mufreso from '../assets/art/mufreso.webp';
import silence from '../assets/art/silence.webp';

export interface Idea {
  /** Its own page */
  href: string;
  name: string;
  /** The idea's colour, for its name over a headline. */
  color: string;
  /** In the menu. */
  menu: string;
  /** On the homepage, under its stone. */
  short: string;
  /** On the Method page. */
  long: string;
  stone: ImageMetadata;
}

export const silencePractice: Idea = {
  href: '/method/silence-practice/',
  name: 'Silence practice',
  color: 'var(--silence)',
  menu: 'Sit with total freedom. No technique, no state to reach.',
  short: 'Sit with total freedom. No technique, no state to reach.',
  long: 'Find your direction again, with your mind exactly as it is. Silence does the work.',
  stone: silence,
};

export const silenceAthlete: Idea = {
  href: '/method/silence-athlete/',
  name: 'The Silence Athlete',
  color: 'var(--strength)',
  menu: 'What your body really needs. The essentials, for life.',
  short: 'The essentials your body needs for life, with Silence at the center.',
  long: 'The essentials your body needs for life, with Silence at the center.',
  stone: athlete,
};

export const mufresoIdea: Idea = {
  href: '/method/mufreso/',
  name: 'Mufreso',
  color: 'var(--nutrition)',
  menu: 'Eat well for life. Stock good ingredients, just add liquid.',
  short: 'A stocked kitchen, so eating well needs no daily decision.',
  long: 'An ingredient-based nutrition system, built around muesli, smoothie and one-pot. Just add liquid.',
  stone: mufreso,
};

export const ideas = [silencePractice, silenceAthlete, mufresoIdea];

/** The same idea, for those who want to go further. */
export const inDepth = ({ href }: Idea) => `${href}in-depth/`;

export const idealWeek = {
  href: '/method/ideal-week/',
  name: 'Your ideal week',
  color: 'var(--olive-bright)',
  menu: 'Habits that last. Written down once, improved every week.',
  long: 'What you eat, how you train, when you practice Silence. Written down once, improved every week.',
};

export const wholenessHub = {
  href: '/method/wholeness-hub/',
  name: 'The Wholeness Hub',
  color: 'var(--ink-2)',
  menu: 'One room for all of it. Start with one corner.',
  long: 'The week gives your habits a time.\nThe Hub gives them a place.',
};

/** Every page of the Method, in the order of the menus and the footer. */
export const pages = [...ideas, idealWeek, wholenessHub];

export const wholeness = {
  name: 'Wholeness',
  line: 'Walk the path and you become whole. Keep walking and you stay whole.',
};

/** The words around the sections of an idea's page (layouts/IdeaPage.astro). */
export interface IdeaCopy {
  meta: { title: string; description: string };
  idea: { name: string; color: string };
  /** The promise of the page, then its light half. */
  title: { bold: string; light: string };
  intro: string;
  /** Where it shows up in the app. */
  app: {
    bold: string;
    light?: string;
    text: string;
    shot: ImageMetadata;
    alt: string;
    /** Under the words, small. */
    note?: string;
    /** On a phone, only the upper half of the picture: the page showed this screen before. */
    cut?: boolean;
  };
  /** The same idea in depth, for those who want to go further: its page, one line about it, and a
      photo from Phil's own home that leads there, drawn for a wide screen and for a phone
      (components/Further.astro). */
  deep?: { page: DeepCopy; line: string; wide: ImageMetadata; phone: ImageMetadata; alt: string };
  next: { label: string; to: (typeof pages)[number]; line?: string };
}

/** What most people know or hear, then what this page says to it. */
export interface Say {
  quiet?: string;
  clear?: string;
}

/** One of three short points under a section. */
export interface Point {
  title: string;
  text: string;
  more?: { label: string; href: string };
}

/** What every page in depth has around its chapters (layouts/DeepPage.astro). */
export interface DeepCopy {
  meta: { title: string; description: string };
  idea: Idea;
  /** What most people do, then what Phil does instead. */
  title: { bold: string; light: string };
  /** One line right under the title. */
  answer?: string;
  by: string;
  /** The question a reader comes with. It opens the text. */
  question: string;
  opening: string;
  /** A paragraph after the opening, in the size of the text. */
  intro?: string;
  end: { bold: string; light: string };
  /** `href` when it leads to the other page in depth and not to the idea's own. */
  next: { label: string; to: Idea; href?: string };
}

/** A chapter of a page in depth: its name in the contents, its heading, and the paragraphs before
    and after its picture. */
export interface Chapter {
  id: string;
  short: string;
  title: string;
  before: string[];
  after?: string[];
}
