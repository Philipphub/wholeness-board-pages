// What every page of the site shares: where the app is, and the links in the menu and the footer.

/**
 * False until the app is on the App Store. Turning it on shows the App Store badge where the page
 * says "Coming soon", shows a QR code to the store on a computer, adds the Download button to the
 * menu, and lets Safari on iPhone show its own "Open in App Store" bar on every page.
 */
export const APP_IS_LIVE = false;

export const SITE_NAME = 'Wholeness Board';

/** What public/og.png shows, for someone who can't see it. Redraw it with scripts/og.mjs. */
export const OG_ALT =
  'Wholeness Board: “Stay whole for a lifetime.” A weekly planner for iPhone, beside the app’s Today screen.';

export const APP_STORE_ID = '6760431772';
export const STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/** The menu. */
export const menu = [
  { label: 'How it works', href: '/how-it-works/' },
  { label: 'Pricing', href: '/pricing/' },
];

/** Where the Download button in the menu leads: the end of the homepage, where the badge is. */
export const DOWNLOAD_HREF = '/#download';

export const footerLinks = [
  { key: 'faq', label: 'FAQ', href: '/faq/' },
  { key: 'privacy', label: 'Privacy', href: '/privacy/' },
  { key: 'terms', label: 'Terms', href: '/terms/' },
  { key: 'support', label: 'Support', href: '/support/' },
  { key: 'impressum', label: 'Legal notice', href: '/impressum/' },
] as const;

export type PageKey = (typeof footerLinks)[number]['key'];
