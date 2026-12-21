// Draws public/og.png, the picture a link to the site shows in Messages, WhatsApp and the like:
// the olive, the homepage's headline and Today in a phone. It is drawn once and committed, not at
// build time, because the letters come from this Mac's fonts. Run it again when the headline or
// the screenshot changes:  node scripts/og.mjs
import sharp from 'sharp';

const W = 1200;
const H = 630;

// The phone: a black body that runs off the lower edge, the screenshot inside it.
const PHONE = { x: 792, y: 84, w: 320, pad: 9, radius: 53 };
const SHOT = { w: PHONE.w - PHONE.pad * 2, radius: 44 };
const shotHeight = H - PHONE.y - PHONE.pad;

const FONT = "'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif";

// The olive from src/components/Olive.astro, drawn 60 px tall.
const OLIVE = `
  <g transform="translate(88 86) scale(${60 / 875}) translate(-170 -70)">
    <g transform="matrix(1.2389 0 0 1.2389 -122.33 -122.33)" fill="url(#leaves)">
      <path d="M437.99 199.16Q460.96 192.5 485.39 205.09C521.35 251.42 527.17 334.18 514.71 388.59L509.58 411.01L488.18 407.89L488.06 384.89C487.57 294.22 481.77 274.48 437.99 199.16Z"/>
      <path d="M250.93 169.58C354.25 182.81 457.7 242.94 490.31 346.82C476.65 335.6 463.82 323.44 449.98 312.44C413.68 283.56 371.25 264.08 329.2 245.25C359.57 294.05 430.73 329.5 469.02 374.84C449.72 373.67 430.33 372.62 411.58 367.59C320.69 343.15 259.87 261.29 250.93 169.58Z"/>
      <path d="M797.6 173.59C765.29 169.27 732.44 166.25 699.89 171.1C599.9 186.01 521.51 259.93 510.52 361.35L501.57 370.57L505.3 383.94L506.91 394.29C504.75 329.19 590.88 266.24 644.13 241.08C669.6 229.04 696.73 221.03 723.6 212.99C659.91 248.67 594.3 290.12 553.82 352.66C549.04 360.05 543.53 367.07 540.21 375.29C567.79 370.45 596.09 371.53 623.48 365.58C718.24 345 782.86 267.49 797.6 173.59Z"/>
    </g>
    <g transform="matrix(1.2389 0 0 1.2389 -122.33 -122.33)">
      <path d="M595.59 842.21A235.22 189.26 66.5 0 1 408.01 410.79A235.22 189.26 66.5 0 1 595.59 842.21Z" fill="url(#fruit)"/>
      <ellipse cx="430" cy="520" rx="46" ry="82" transform="rotate(25 430 520)" fill="#FFFFFF" fill-opacity="0.28"/>
      <path d="M644.42 662.56A90.97 55.56 -59.4 0 1 551.79 819.18A90.97 55.56 -59.4 0 1 644.42 662.56Z" fill="url(#hole)"/>
    </g>
  </g>`;

const card = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glow" cx="0.78" cy="0.62" r="0.55">
      <stop offset="0" stop-color="#B7C44F" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#B7C44F" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="leaves" gradientUnits="userSpaceOnUse" x1="0" y1="168.6" x2="0" y2="411">
      <stop offset="0" stop-color="#9DAD3E"/><stop offset="1" stop-color="#6F7A2C"/>
    </linearGradient>
    <linearGradient id="fruit" x1="0.2" y1="0.1" x2="0.8" y2="0.95">
      <stop offset="0" stop-color="#E2EC7A"/><stop offset="0.5" stop-color="#B7C44F"/><stop offset="1" stop-color="#7E8A22"/>
    </linearGradient>
    <linearGradient id="hole" x1="0.3" y1="0" x2="0.7" y2="1">
      <stop offset="0" stop-color="#161D05"/><stop offset="1" stop-color="#3A4614"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#121410"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${OLIVE}
  <text x="150" y="128" font-family="${FONT}" font-size="30" font-weight="600" fill="#f7f7f2" letter-spacing="-0.3">Wholeness Board</text>
  <text x="84" y="322" font-family="${FONT}" font-size="104" font-weight="700" fill="#f7f7f2" letter-spacing="-3.6">Stay whole</text>
  <text x="84" y="428" font-family="${FONT}" font-size="104" font-weight="300" fill="#f7f7f2" letter-spacing="-3.6">for a lifetime.</text>
  <text x="88" y="512" font-family="${FONT}" font-size="32" font-weight="400" fill="#f0f0e4" fill-opacity="0.66">A weekly planner for iPhone.</text>
  <rect x="${PHONE.x}" y="${PHONE.y}" width="${PHONE.w}" height="${H}" rx="${PHONE.radius}" fill="#000" stroke="#ffffeb" stroke-opacity="0.16"/>
</svg>`;

// The screenshot with the screen's round upper corners.
const mask = `
<svg xmlns="http://www.w3.org/2000/svg" width="${SHOT.w}" height="${shotHeight}">
  <rect width="${SHOT.w}" height="${shotHeight + SHOT.radius}" rx="${SHOT.radius}" fill="#fff"/>
</svg>`;

const shot = await sharp('src/assets/screens/today.jpg')
  .resize({ width: SHOT.w })
  .extract({ left: 0, top: 0, width: SHOT.w, height: shotHeight })
  .composite([{ input: Buffer.from(mask), blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(Buffer.from(card))
  .composite([{ input: shot, left: PHONE.x + PHONE.pad, top: PHONE.y + PHONE.pad }])
  .png({ compressionLevel: 9 })
  .toFile('public/og.png');

console.log('public/og.png written');
