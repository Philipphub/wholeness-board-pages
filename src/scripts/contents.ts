// The contents beside a text mark the part that is being read.
const links = [...document.querySelectorAll<HTMLAnchorElement>('.contents a')];
const parts = links.map((link) => document.querySelector(link.hash)!);

const mark = new IntersectionObserver(
  () => {
    const reading = parts.findLastIndex(
      (part) => part.getBoundingClientRect().top < innerHeight * 0.4,
    );
    links.forEach((link, i) => {
      if (i === Math.max(0, reading)) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  },
  { rootMargin: '0px 0px -60% 0px' },
);
for (const part of parts) mark.observe(part);
