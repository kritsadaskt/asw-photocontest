import y2026 from './2026'
import y2027 from './2027'

const all = [y2026, y2027]

// Years rendered by this app (published only), newest first
export const years = all.filter((y) => y.published).sort((a, b) => b.year - a.year)
export const latestYear = years[0].year
export const getYear = (year) => years.find((y) => y.year === Number(year))

// Past years that are frozen static builds (React) living in /photocontest/<year>/ on the server
export const frozenYears = [2023, 2024, 2025]

// Footer list: every year except the current one, ascending
export function otherYears(current) {
  const list = [
    ...frozenYears.map((y) => ({ year: y, external: true, href: `/photocontest/${y}/` })),
    ...years.map((y) => ({ year: y.year, external: false, to: `/${y.year}` })),
  ]
  return list.filter((i) => i.year !== Number(current)).sort((a, b) => a.year - b.year)
}
