// The pictures of light wait in the dark until they come into view: whatever is marked with
// data-light carries data-waiting until then.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.removeAttribute('data-waiting');
        seen.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -35% 0px' },
  );
  for (const light of document.querySelectorAll('[data-light]')) {
    light.setAttribute('data-waiting', '');
    seen.observe(light);
  }
}
