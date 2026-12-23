// The ideas Wholeness Board is built on, by the names the site gives them. The homepage, the Method
// page and the footer share them. The words come from the briefs in the app repo's docs/method/.
//
// The sphere is wholeness: it opens and closes the site, because it is already in everyone. The
// three stones are what you practice. Your ideal week brings them together, and is always drawn
// as a week.
//
// Each idea and the ideal week have a page of their own. Its words are in the file of the same
// name beside this one, in the shape of IdeaCopy.
import type { ImageMetadata } from 'astro';
import athlete from '../assets/art/athlete.webp';
import mufreso from '../assets/art/mufreso.webp';
import silence from '../assets/art/silence.webp';

export interface Idea {
  /** Its own page */
  href: string;
  name: string;
  /** On the homepage, under its stone. */
  short: string;
  /** On the Method page. */
  long: string;
  stone: ImageMetadata;
}

export const silencePractice: Idea = {
  href: '/method/silence-practice/',
  name: 'Silence practice',
  short: 'Sit with total freedom. No technique, no state to reach.',
  long: 'Regularly exposing yourself to Silence with total freedom, and trusting Silence to do the work.',
  stone: silence,
};

export const silenceAthlete: Idea = {
  href: '/method/silence-athlete/',
  name: 'The Silence Athlete',
  short: 'Five pillars around Silence. Tuned, not maxed out.',
  long: 'Silence at the center, a few essential body practices around it, each one tuned rather than maxed out.',
  stone: athlete,
};

export const mufresoIdea: Idea = {
  href: '/method/mufreso/',
  name: 'Mufreso',
  short: 'A stocked kitchen, so eating well needs no daily decision.',
  long: 'Healthy eating as a stocked system: dry and frozen ingredients, made ready with liquid.',
  stone: mufreso,
};

export const ideas = [silencePractice, silenceAthlete, mufresoIdea];

/** The same idea, for those who want to go further. */
export const inDepth = ({ href }: Idea) => `${href}in-depth/`;

export const idealWeek = {
  href: '/method/ideal-week/',
  name: 'Your ideal week',
  /** In the menu. */
  short: 'Written down once, improved every week.',
  long: 'What you eat, how you train, when you practice Silence. Written down once, improved every week.',
};

export const wholeness = {
  name: 'Wholeness',
  line: 'Walk the path and you become whole. Keep walking and you stay whole.',
};

/** A part of an idea's page: a heading and its paragraphs. A paragraph can open in bold. */
export interface Part {
  id: string;
  title: string;
  text: (string | { bold: string; rest: string })[];
}

/** The words of an idea's page, in page order. */
export interface IdeaCopy {
  meta: { title: string; description: string };
  name: { bold: string; light?: string };
  intro: string;
  before: Part[];
  /** The page's own large picture, between the two halves of the text, if the contents list it. */
  picture?: { id: string; title: string };
  after: Part[];
  not: string[];
  app: {
    light: string;
    text: string;
    shot: ImageMetadata;
    alt: string;
    /** Under the words, small. */
    note?: string;
  };
  /** The same idea in depth, for those who want to go further: its page, and a photo from Phil's own
      home that leads there, drawn for a wide screen and for a phone (components/Further.astro). */
  deep?: { page: DeepCopy; wide: ImageMetadata; phone: ImageMetadata; alt: string };
  next: { label: string; to: Idea | typeof idealWeek };
}

/** What every page in depth has around its chapters (layouts/DeepPage.astro). */
export interface DeepCopy {
  meta: { title: string; description: string };
  idea: Idea;
  /** The idea's colour, for its name over the headline */
  color: string;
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
