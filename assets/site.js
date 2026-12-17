const header = document.querySelector('.site-header');
const mainNav = header?.querySelector('nav');
const compactHeader = window.matchMedia('(max-width:650px)');
const navGroups = Array.from(document.querySelectorAll('.site-header nav, .jump-nav'), nav => ({
  nav,
  items: Array.from(nav.querySelectorAll('a[href^="#"]'), link => ({
    link,
    section: document.getElementById(link.hash.slice(1)),
  })).filter(item => item.section),
})).filter(group => group.items.length);
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
const parallaxFrames = document.querySelectorAll('.parallax-frame');
let frame = 0;

function paintScroll() {
  frame = 0;
  const remainingHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (header && !motion.matches) {
    const progress = remainingHeight > 0 ? Math.min(1, window.scrollY / remainingHeight) : 0;
    header.style.setProperty('--scroll-progress', progress);
  }
  const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
  if (!motion.matches) {
    if (hero) {
      const offset = Math.min(56, Math.max(0, window.scrollY) * 0.18);
      hero.style.setProperty('--hero-glow-offset', offset + 'px');
    }
    for (const panel of parallaxFrames) {
      const { top, bottom, height } = panel.getBoundingClientRect();
      if (bottom < headerBottom || top > window.innerHeight || !height) continue;
      const center = top + height / 2;
      const travel = (center - window.innerHeight / 2) / ((window.innerHeight + height) / 2);
      const distance = Math.min(height * 0.06, 22);
      panel.style.setProperty('--parallax-y', (Math.max(-1, Math.min(1, travel)) * distance).toFixed(2) + 'px');
    }
  }
  for (const group of navGroups) {
    const { nav, items } = group;
    const threshold = headerBottom + 110;
    const atBottom = window.scrollY > 0 && remainingHeight - window.scrollY < 3;
    const current = atBottom && nav === mainNav
      ? items.at(-1)
      : items.findLast(({ section }) => section.getBoundingClientRect().top <= threshold);
    if (current === group.current) continue;
    group.current?.link.removeAttribute('aria-current');
    group.current = current;
    if (!current) continue;
    current.link.setAttribute('aria-current', 'location');
    if (nav === mainNav && nav.scrollWidth > nav.clientWidth) {
      const link = current.link.getBoundingClientRect();
      const strip = nav.getBoundingClientRect();
      if (link.left < strip.left) nav.scrollLeft += link.left - strip.left - 3;
      if (link.right > strip.right) nav.scrollLeft += link.right - strip.right + 3;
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
  const panels = document.querySelectorAll('main .feature, main .tool-card, main .research-story');
  for (const panel of panels) {
    if (panel.getBoundingClientRect().top > window.innerHeight) reveal.observe(panel);
  }
}
