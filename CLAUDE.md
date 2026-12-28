# wholenessboard.com

The public website of Wholeness Board, built with Astro and served by GitHub Pages. The app's code
and its backlog live in the private `Philipphub/wholeness-board` repo, cloned beside this one. The
design and all the wording live in Paper, in the file "Wholeness Board", page "Website · the whole site".

## Commands

- `npm install`, then `npm run dev`: the site at <http://localhost:4321>, reloading on every save.
  Add `-- --host` to open it on an iPhone on the same Wi-Fi
- `npm run build`: the finished site in `dist/`. `npm run preview` serves exactly that
- In Claude Code's sandbox: put `/opt/homebrew/bin` first on `PATH` (Node 26), set
  `npm_config_cache=$TMPDIR/npm-cache`, and give npm `registry.npmjs.org`. A local server needs
  `sandbox.network.allowLocalBinding` or a run outside the sandbox

## Where things are

- `src/layouts/Site.astro` is the frame of every page: the head, the menu and the footer.
  `src/layouts/Page.astro` puts one narrow column of text inside it, for the legal pages
- `src/site.ts` holds the menu, the footer links and `APP_IS_LIVE`. It is `false` until the app is
  on the App Store; `true` swaps every "Coming soon" for the App Store badge and its QR code, adds the Download
  button to the menu and turns on Safari's "Open in App Store" bar. Release day is that one line
- "Method" in the menu opens `src/components/MethodPanel.astro`, the ideas with their stones; on a
  phone they stand in the open menu. Every page under `/method/` also has
  `src/components/MethodBar.astro` at the top: from idea to idea, and "In short" or "In depth" for
  the same one. It hides on the way down and comes back on the way up, so what sticks or is jumped
  to on those pages leaves room for it
- `src/pages/index.astro` is the homepage: the whole, the pieces, the three ideas, the week that
  brings them together, the room, the app, and Silence again. Its words and screenshots are in
  `src/copy/home.ts`, its larger pictures in `src/components/home/`
- `src/pages/method/index.astro` is the Method page, with its words in `src/copy/method.ts`. The
  names of the ideas and the lines about them are in `src/copy/ideas.ts`, shared with the homepage
  and the footer. Both pages take their look from `src/styles/story.css`
- The five pages under Method (`silence-practice`, `silence-athlete`, `mufreso`, `ideal-week` and
  `wholeness-hub` in `src/pages/method/`) share one frame, `src/layouts/IdeaPage.astro`: the hero, the
  app, the way in depth and the next idea. What stands between is each page's own, made of small
  shared parts (`Say`, `Before`, `Points`, `Rules`, `Figures`). Every heading says what the reader
  gets. Their words are in the file of the same name in `src/copy/`
- Phil's own week is in `src/copy/my-week.ts`, drawn by `src/components/Week.astro`. Only minutes per
  pillar are public: never his exercises, weights or reps
- What a page in short and the one in depth both show is one component: `Storm`, `Covered`, `Meals`,
  `Pot`, `MufresoFlow`, `Seasons`
- A page in depth goes further than an idea's own page, which ends with it (`deep` in its copy,
  `src/components/Further.astro`): a photo from Phil's home in `src/assets/home/`, with the title of
  the page in depth on it. The stones stand for the ideas, the photos for his life. Each title says
  what most people do, then what he does instead.
  `src/layouts/DeepPage.astro` is the frame, `src/components/Chapter.astro` a chapter, and
  `src/lines-loud.ts` the lines at their wildest. There are three, `in-depth.astro` in
  `src/pages/method/silence-athlete/`, `silence-practice/` and `mufreso/`, and each leads to the next.
  Phil speaks there himself. The photos of his room may be public (he agreed)
- `src/assets/kitchen/` holds the pictures of Mufreso: Phil's own photos of his food and his
  kitchen, which may be public (he agreed), and generated ones: the three plates of ingredients and
  the two of a freezer (`drawer.webp`, `freezer-open.webp`). Never call that freezer his, not in an
  alt text either
- `src/components/MufresoFlow.astro` is his own drawing of the method
- `src/components/Light.astro` is a picture made of light, or a photo that fades into the dark, one
  for a wide screen and one for a phone. The pictures of light are in `src/assets/light/`. They come up out of the dark
  once, when they come into view (`src/scripts/light.ts`)
- **What moves, and what never does.** Only the world moves: the lines flow, tear and storm, and the
  week fills in. The sphere, the stones and the words never move by themselves. `src/scripts/light.ts` holds back
  whatever waits for its moment (`data-light`): the pictures of light, the pot, the dials, the week on
  the homepage (`<Week fills />`) and the next weeks on the ideal week's page
- What the pictures stand for: the sphere is wholeness, already in everyone. The three stones are
  what you practice: Silence practice (blue), the Silence Athlete (amber), Mufreso (green). The
  lines are the life we live in: torn on the surface, still underneath, and flowing around the
  whole. The ideal week is always drawn as a week, never as lines
- `src/lines.ts` works out the lines, `src/components/Field.astro` draws them at build time, and
  `src/scripts/field.ts` moves them with the scroll: they tear, they settle, and the storm around the
  ring rises. Around the sphere at the top of the homepage and in `End.astro`, light drifts along
  them (`drift` in the field), by turns over the sphere and beneath it. The lines themselves lie still
  there: swaying lines were tried and dropped (Phil's decision). Without JavaScript, or for someone who asks their device for
  less motion, everything stands finished. Nothing on the site spins
- `src/components/Sit.astro` is the one-minute sit, once per page; any `data-sit` button opens it.
  Its countdown looks like the app's own timer
- The section about Phil is a small photo beside his words, `maker` in `src/copy/home.ts`. No links
  to his videos there (his decision)
- `src/pages/how-it-works.astro` is the How it works page: one week with the app. On a wide screen
  one phone stays while the words pass, and its screen changes with them. A line of script inside
  the page sets that layout before anything is drawn, so the headline never jumps. Words in
  `src/copy/how.ts`.
  They say how the app works and follow the App Store listing; why belongs on the Method pages
- `src/pages/pricing.astro` is the Pricing page, with its words in `src/copy/pricing.ts`. They
  follow the Terms of Use and the app's Pro screen, and the prices are the ones in App Store
  Connect: a price that changes there changes in that file too
- `src/pages/faq.astro` is the FAQ, linked from the footer, with its questions in
  `src/copy/faq.ts`. Each answer says what the app does today and follows the Support page, the
  Privacy Policy and the Terms; when one of those changes, check the answer that quotes it
- `src/components/End.astro` closes the homepage, How it works, Pricing and the pages in depth: the
  sphere, one line, the sit
- A shared link's preview (title, description, picture) comes from `Site.astro` on every page. The
  picture is `public/og.png`, drawn once by `node scripts/og.mjs` and committed; run it again when
  the homepage's headline or its first picture changes
- `src/components/QrCode.astro` draws a QR code at build time with `qrcode-generator`, the one
  package beside Astro. `StoreLink` shows it under the badge, on a computer only
- `src/pages/404.astro` is what a wrong address shows
- `src/components/Screen.astro` draws a screenshot in a phone. The screenshots are in
  `src/assets/screens/`, the stones and the sphere in `src/assets/art/`, and Astro shrinks them at
  build time

## How it is published

`.github/workflows/deploy.yml` builds and publishes every push to `main`. Pages' source is GitHub
Actions. The domain is at Namecheap: four `A` records for `wholenessboard.com` and a `CNAME` from
`www` to `philipphub.github.io`; `public/CNAME` names the domain. Leave the other DNS records
alone: `support@wholenessboard.com` forwarding and the Resend records for sign-in emails live
there too.

## Rules

- **This repo is public.** Everything committed here, branches included, can be read by anyone.
  No drafts, nothing unpublished, no secrets
- **The legal pages never move:** `/privacy/`, `/support/` (with `#delete-account`), `/terms/` and
  `/impressum/`. The app (`constants/links.ts`) and App Store Connect link to them
- **Load nothing from other sites.** The privacy policy promises that the pages set no cookies and
  load nothing from other sites: no outside fonts, scripts, embeds or analytics. Link to YouTube
  instead of embedding it
- **Text about the method comes only from Phil.** The settled wording is in Paper: take it word for
  word, and never write or change a line about the method without his OK
- **When the privacy policy changes,** change its "Last updated" date, and check that the App
  Privacy answers in App Store Connect still agree
- **Don't deploy while App Review is looking at the app:** the reviewer opens the privacy and
  support links
- The look is the app's: dark only, the Olive palette in `src/styles/site.css`, system fonts
- **App screenshots show example data only.** Take them on the example-data account of the iPhone
  18 Pro Max simulator, with the status bar at 9:41. Never a screenshot of a real account. For
  prices in euros, set the simulator's `AppleLocale` to `en_US@currency=EUR` and restart it. In
  the Silence tab the room is filled with 108 example people, and the page says that they are
  examples

## Issues and pull requests

Issues live in the app repo with the `website` label (epic #1288). Branch as
`<type>/<number>-<slug>`, and close the issue from the PR here with
`Closes Philipphub/wholeness-board#<number>`.
