// The FAQ's questions and answers, in page order. Every answer says what the app does today and
// follows the Support page, the Privacy Policy and the Terms of Use, which have the details. No
// answer promises anything the app doesn't do yet.

export const meta = {
  title: 'FAQ: Wholeness Board',
  description:
    'Short answers about Wholeness Board: devices, offline use and sync, where your data is, exporting and deleting it, and Pro.',
};

export const lead = {
  label: 'FAQ',
  bold: 'Common questions.',
  light: 'Short answers.',
};

interface Answer {
  q: string;
  a: string;
  /** Where the details are. */
  link?: { label: string; href: string };
}

export const groups: { name: string; items: Answer[] }[] = [
  {
    name: 'The app',
    items: [
      {
        q: 'Which devices does it run on?',
        a: 'iPhone only.',
      },
      {
        q: 'Do I need an account?',
        a: 'Yes. You sign in with Apple, or with a one-time code sent to your email, so your data can sync between your devices.',
      },
      {
        q: 'Can I add my own categories?',
        a: 'No. The eleven categories are fixed. You choose what goes in them.',
        link: { label: 'How it works', href: '/how-it-works/' },
      },
      {
        q: 'Is it free?',
        a: 'Every week you plan and log stays free, and so does Silence. Pro opens Summary for Practice, Mufreso and Supplements.',
        link: { label: 'Pricing', href: '/pricing/' },
      },
    ],
  },
  {
    name: 'Offline and sync',
    items: [
      {
        q: 'Does it work offline?',
        a: 'Yes. Everything is saved on your device first. Changes sync when you’re back online, and Account → Sync shows what is still waiting.',
      },
      {
        q: 'Does it sync between phones?',
        a: 'Yes. Sign in with the same Apple ID or email on each one, and your data syncs between them.',
        link: { label: 'Support: when a change doesn’t show up', href: '/support/' },
      },
    ],
  },
  {
    name: 'Your data',
    items: [
      {
        q: 'Where is my data?',
        a: 'What you plan and log is stored on your device and on my server, and nowhere else. The server is in the EU (Frankfurt, Germany).',
      },
      {
        q: 'Who can see it?',
        a: 'On the server, database rules let each account read only its own data. I don’t look at it, except when you ask me to help with a problem. No ads, no tracking, no analytics.',
        link: { label: 'Privacy Policy', href: '/privacy/' },
      },
      {
        q: 'What do others see when I sit in Silence?',
        a: 'A number, and a dot for each person. No names, no chat, no streaks. Nothing about the room is saved: you leave it when your sit ends or the app closes.',
      },
      {
        q: 'Can I export my data?',
        a: 'Yes, at any time and for free. The ⋯ menu exports a day, a week, your plan or your routines as text. Exporting a range from Summary is part of Pro.',
      },
      {
        q: 'How do I delete my account?',
        a: 'In the app: Account → Manage Data → Delete Account, then type DELETE to confirm. Your account and everything synced with it are deleted from the server, and the app removes them from this device.',
        link: { label: 'Support: delete my account', href: '/support/#delete-account' },
      },
    ],
  },
  {
    name: 'Pro',
    items: [
      {
        q: 'What does Pro add?',
        a: 'Summary for Practice, Mufreso and Supplements. Every week, logging, routines and Silence stay free. To see it first, tap Preview Pro with example weeks on the Pro screen or the Summary tab.',
        link: { label: 'Pricing', href: '/pricing/' },
      },
      {
        q: 'How do I cancel?',
        a: 'In Settings → your name → Subscriptions. Pro stays open until the end of the period you paid for.',
      },
      {
        q: 'Can I get a refund?',
        a: 'Apple handles payments, so refunds go through Apple at reportaproblem.apple.com.',
        link: { label: 'Terms of Use', href: '/terms/' },
      },
      {
        q: 'I subscribed on another iPhone. How do I get Pro here?',
        a: 'Open Account → Pro and tap Restore Purchases, signed in to the same Apple Account in the App Store.',
      },
    ],
  },
];

export const more = {
  title: 'Something else?',
  text: 'Wholeness Board is made by one person, so an answer can take a few days.',
  email: 'support@wholenessboard.com',
};
