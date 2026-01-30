/**
 * Page order for slider navigation. Arrows cycle through these routes.
 */
export const PAGES = [
  { path: '/', name: 'Home' },
  { path: '/about', name: 'About Me' },
  { path: '/resume', name: 'Resume' },
  { path: '/portfolio', name: 'Portfolio' },
  { path: '/blog', name: 'Blog' },
  { path: '/contact', name: 'Contact' },
  { path: '/extra', name: 'Extra' },
];

export function pageIndex(pathname) {
  const idx = PAGES.findIndex((p) => p.path === pathname);
  return idx >= 0 ? idx : 0;
}

export function prevPage(pathname) {
  const i = pageIndex(pathname);
  return PAGES[i > 0 ? i - 1 : PAGES.length - 1];
}

export function nextPage(pathname) {
  const i = pageIndex(pathname);
  return PAGES[i < PAGES.length - 1 ? i + 1 : 0];
}
