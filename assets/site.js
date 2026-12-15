const header = document.querySelector('.site-header');
const mainNav = header?.querySelector('nav');
const compactHeader = window.matchMedia('(max-width:650px)');
const jumpLinks = Array.from(document.querySelectorAll('.jump-nav a'), link => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
})).filter(item => item.section);
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;

function paintScroll() {
  frame = 0;
  const remainingHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (header && !motion.matches) {
    const progress = remainingHeight > 0 ? Math.min(1, window.scrollY / remainingHeight) : 0;
    header.style.setProperty('--scroll-progress', progress);
  }
  if (jumpLinks.length) {
    const threshold = (header?.getBoundingClientRect().bottom ?? 0) + 110;
    const current = jumpLinks.findLast(({ section }) => section.getBoundingClientRect().top <= threshold);
    for (const item of jumpLinks) {
      if (item === current) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
  }
}

function requestPaint() {
  if (!frame) frame = window.requestAnimationFrame(paintScroll);
}

function resizeHeader() {
  if (header && mainNav) {
    const brandRow = compactHeader.matches
      ? Math.round(mainNav.getBoundingClientRect().top - header.getBoundingClientRect().top)
      : 0;
    const root = document.documentElement.style;
    root.setProperty('--brand-row-height', brandRow + 'px');
    root.setProperty('--header-height', (header.offsetHeight - brandRow) + 'px');
  }
  requestPaint();
}

resizeHeader();
if (header && 'ResizeObserver' in window) new ResizeObserver(resizeHeader).observe(header);
window.addEventListener('resize', resizeHeader);
window.addEventListener('scroll', requestPaint, { passive: true });
motion.addEventListener('change', requestPaint);

if ('IntersectionObserver' in window && 'animate' in Element.prototype && !motion.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      if (!motion.matches && entry.boundingClientRect.top > (header?.getBoundingClientRect().bottom ?? 0)) {
        entry.target.animate(
          [{ opacity: 0.8, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 480, easing: 'cubic-bezier(.2,.75,.25,1)' },
        );
      }
    }
  }, { threshold: 0.12 });
  const panels = document.querySelectorAll('main .story-tile, main .feature, main .tool-card, main .research-story');
  for (const panel of panels) {
    if (panel.getBoundingClientRect().top > window.innerHeight) reveal.observe(panel);
  }
}
