// What every page of the site shares: where the app is, and the links in the menu and the footer.
import { idealWeek, ideas } from './copy/ideas';

/**
 * False until the app is on the App Store. Turning it on shows the App Store badge where the page
 * says "Coming soon", shows a QR code to the store on a computer, adds the Download button to the
 * menu, and lets Safari on iPhone show its own "Open in App Store" bar on every page.
 */
export const APP_IS_LIVE = false;

export const SITE_NAME = 'Wholeness Board';

/** What public/og.png shows, for someone who can't see it. Redraw it with scripts/og.mjs. */
export const OG_ALT =
  'Wholeness Board: “Stay whole for a lifetime.” A weekly planner for iPhone, beside a sphere of blue, amber and green crystal.';

export const APP_STORE_ID = '6760431772';
export const STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/** The first entry of the menu. It opens the ideas (components/MethodPanel.astro), and every page
    under it has a bar that leads from one to the next (components/MethodBar.astro). */
export const method = {
  label: 'Method',
  href: '/method/',
  overview: 'The whole method',
};

/** The rest of the menu. */
export const menu = [
  { label: 'How it works', href: '/how-it-works/' },
  { label: 'Pricing', href: '/pricing/' },
];

/** Where the Download button in the menu leads: the end of the homepage, where the badge is. */
export const DOWNLOAD_HREF = '/#download';

/** The footer's columns. */
export const footer = [
  {
    title: 'Method',
    links: [...ideas, idealWeek].map(({ name, href }) => ({ label: name, href })),
  },
  {
    title: 'The app',
    links: [
      { label: 'How it works', href: '/how-it-works/' },
      { label: 'Pricing', href: '/pricing/' },
      { label: 'FAQ', href: '/faq/' },
      { label: 'Support', href: '/support/' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Terms', href: '/terms/' },
      { label: 'Legal notice', href: '/impressum/' },
    ],
  },
];

export const PROMISE = 'No ads, no tracking. Your data lives on your iPhone first.';
