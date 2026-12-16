import { watchEffect } from 'vue'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

// Keeps <title> and social meta tags in sync with the year being shown
export function useYearHead(yearRef) {
  watchEffect(() => {
    const y = yearRef.value
    if (!y) return
    document.title = y.title
    setMeta('meta[name="description"]', 'content', y.description)
    setMeta('meta[property="og:title"]', 'content', y.title)
    setMeta('meta[property="og:description"]', 'content', y.description)
    setMeta('meta[name="twitter:title"]', 'content', y.title)
    setMeta('meta[name="twitter:description"]', 'content', y.description)
  })
}

export const fullName = (p) => `${p.prefix} ${p.name} ${p.lastname}`
