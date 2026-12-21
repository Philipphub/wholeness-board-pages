# wholenessboard.com

The public website of Wholeness Board, built with Astro and served by GitHub Pages. The app's code,
its backlog and the method briefs live in the private `Philipphub/wholeness-board` repo, cloned
beside this one as `260920-wholenessboard`.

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
- `src/pages/index.astro` is the homepage. Its words and screenshots are in `src/copy/home.ts`
- `src/pages/how-it-works.astro` is the How it works page, with its words in `src/copy/how.ts`.
  They say how the app works and follow the App Store listing; why belongs on the Method pages
- `src/pages/pricing.astro` is the Pricing page, with its words in `src/copy/pricing.ts`. They
  follow the Terms of Use and the app's Pro screen, and the prices are the ones in App Store
  Connect: a price that changes there changes in that file too
- `src/pages/faq.astro` is the FAQ, linked from the footer, with its questions in
  `src/copy/faq.ts`. Each answer says what the app does today and follows the Support page, the
  Privacy Policy and the Terms; when one of those changes, check the answer that quotes it
- `src/components/Panel.astro` is a dark panel with words beside a phone, as on How it works
- `src/components/Close.astro` is the end these pages share: the olive, one line, the App Store
- A shared link's preview (title, description, picture) comes from `Site.astro` on every page. The
  picture is `public/og.png`, drawn once by `node scripts/og.mjs` and committed; run it again when
  the homepage's headline or the Today screenshot changes
- `src/components/QrCode.astro` draws a QR code at build time with `qrcode-generator`, the one
  package beside Astro. `StoreLink` shows it under the badge, on a computer only
- `src/pages/404.astro` is what a wrong address shows
- `src/components/Screen.astro` draws a screenshot in a phone, `Slice.astro` a close look at part
  of one. The screenshots are in `src/assets/screens/`, and Astro shrinks them at build time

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
- **Text about the method comes only from the briefs** in the app repo's `docs/method/`, and only
  once Phil has finished it. Follow their README's rules
- **When the privacy policy changes,** change its "Last updated" date, and check that the App
  Privacy answers in App Store Connect still agree
- **Don't deploy while App Review is looking at the app:** the reviewer opens the privacy and
  support links
- The look is the app's: dark only, the Olive palette in `src/styles/site.css`, system fonts
- **App screenshots show example data only.** Take them on the example-data account of the iPhone
  18 Pro Max simulator, with the status bar at 9:41. Never a screenshot of a real account

## Issues and pull requests

Issues live in the app repo with the `website` label (epic #1288). Branch as
`<type>/<number>-<slug>`, and close the issue from the PR here with
`Closes Philipphub/wholeness-board#<number>`.
