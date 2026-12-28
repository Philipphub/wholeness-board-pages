// The Pricing page's words, in page order. What is free and what Pro adds follow the Terms of
// Use; what Pro shows is the list on the app's own Pro screen. The prices are the ones set in App
// Store Connect: when they change there, change them here.
import summary from '../assets/screens/summary.png';

export const meta = {
  title: 'Pricing: Wholeness Board',
  description:
    'Wholeness Board is free to plan and log, and so is Silence. Pro opens Summary for €4.99 a month or €39.99 a year, with a two-week free trial on the yearly plan.',
};

export const lead = {
  bold: 'Free to plan and log.',
  light: 'Pro keeps you\u00a0consistent.',
  intro: 'Every week you plan and log stays free, and so does Silence.',
};

export const free = {
  name: 'Free',
  price: 'Free, for good',
  points: [
    'The Template',
    'Every week, past and present',
    'Logging',
    'Routines and sessions',
    'Silence, and Silence’s Summary',
    'Exporting your data',
  ],
  foot: 'The app never locks anything you typed in.',
};

export const pro = {
  name: 'Pro',
  line: 'Pro opens Summary for Practice, Mufreso and Supplements.',
  plans: [
    { name: 'Monthly', price: '€4.99', per: 'a month' },
    { name: 'Yearly', price: '€39.99', per: 'a year', trial: 'Two weeks free' },
  ],
  foot: 'Prices include VAT and may differ by country. The app shows the price in your currency before you buy.',
};

/** What Pro shows, beside a screenshot of Summary. */
export const shows = {
  bold: 'Summary, with Pro.',
  light: 'See whether\u00a0your weeks\u00a0stay\u00a0whole.',
  points: [
    { name: 'What stays consistent', text: 'Week by week and by weekday, against your plan' },
    { name: 'Where your time goes', text: 'Hours per practice, session length and time of day' },
    {
      name: 'How meals and supplements go',
      text: 'Meals off plan, and food costs once you add prices',
    },
    { name: 'How your lifts progress', text: 'Exercise by exercise, over the months' },
    { name: 'Export months at once', text: 'As plain text. Single days and weeks export free.' },
  ],
  preview:
    'To see it first, tap Preview Pro: the example weeks show a sample plan’s year, and nothing is saved.',
  shot: summary,
  alt: 'Summary: the share of planned practice sessions done in the last month, as a line over the weeks.',
};

/** How buying works, each line from the Terms of Use. */
export const buying = {
  title: 'Buying Pro',
  items: [
    {
      name: 'Apple sells it',
      text: 'Pro is a subscription bought in the app through the App Store and charged to your Apple Account.',
    },
    {
      name: 'Free trial',
      text: 'The yearly plan starts with a two-week free trial, once per Apple Account.',
    },
    {
      name: 'Renewal',
      text: 'Pro renews automatically until you cancel it in your App Store account.',
    },
    {
      name: 'Cancelling',
      text: 'Cancelling stops the next renewal.\nPro stays open until the end of the period you paid for.',
    },
    {
      name: 'A new iPhone',
      text: 'Restore Purchases opens Pro on your other devices with the same Apple Account.',
    },
    {
      name: 'When Pro ends',
      text: 'Summary for Practice, Mufreso and Supplements locks again. Nothing else changes: your weeks, logs and routines stay as they are, keep syncing, and stay editable.',
    },
  ],
  more: { label: 'The Terms of Use, in full', href: '/terms/' },
};
