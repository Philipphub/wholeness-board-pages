// Some pictures wait until they come into view: whatever is marked with data-light carries
// data-waiting until then. The pictures of light come up out of the dark as soon as they are a good
// way into the window. What is marked data-light="whole" (the weeks, the dials) waits until most of
// it can be seen, so nobody misses it. For someone who asks their device for less motion, and
// without JavaScript, nothing waits.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const arrived = (target: Element, watch: IntersectionObserver) => {
    target.removeAttribute('data-waiting');
    watch.unobserve(target);
  };

  const seen = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) if (isIntersecting) arrived(target, seen);
    },
    { rootMargin: '0px 0px -35% 0px' },
  );

  const whole = new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio, intersectionRect, rootBounds } of entries) {
        // The second half is for a window too low to ever show most of it.
        const high = intersectionRect.height / (rootBounds?.height ?? innerHeight);
        if (intersectionRatio >= 0.6 || high >= 0.6) arrived(target, whole);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
  );

  for (const light of document.querySelectorAll<HTMLElement>('[data-light]')) {
    light.setAttribute('data-waiting', '');
    (light.dataset.light === 'whole' ? whole : seen).observe(light);
  }
}
