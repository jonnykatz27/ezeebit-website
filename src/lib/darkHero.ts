import { SOLUTIONS, solutionPath } from './solutions'

/**
 * Pages that open on the dark PageHero. On them the header is light-on-dark,
 * and the page's root is Near Black, so the fade-in on arrival happens over
 * dark rather than flashing white first. Every other page, including any path
 * not listed (the 404 page), stays light. A page that starts using PageHero
 * belongs in this list, and every section on it must set its own background.
 */
const DARK_HERO_PATHS = new Set([
  '/', '/in-store', '/online', '/platforms', '/payouts', '/wallets', '/otc', '/pricing', '/developers',
  '/contact', '/book-a-call', '/careers', '/resources', '/resources/about', '/resources/faq', '/resources/blog',
  '/resources/user-manual', '/resources/where-to-spend', '/ezeebit-resources', '/resources/legal', '/signup',
  ...SOLUTIONS.map(solutionPath),
])

/** Pages under these prefixes (a blog post, a store page) open on the dark hero too. */
const DARK_HERO_PREFIXES = ['/blog/', '/resources/stores/']

export const hasDarkHero = (pathname: string) => {
  const path = pathname.replace(/\/+$/, '') || '/'
  return DARK_HERO_PATHS.has(path) || DARK_HERO_PREFIXES.some((prefix) => path.startsWith(prefix))
}
