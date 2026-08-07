import { useCallback, useEffect, useState } from 'react'

export function useLightbox(total: number) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const open = useCallback((index: number) => setActiveIndex(index), [])
  const close = useCallback(() => setActiveIndex(null), [])
  const prev = useCallback(() =>
    setActiveIndex(i => (i !== null ? (i - 1 + total) % total : null)), [total])
  const next = useCallback(() =>
    setActiveIndex(i => (i !== null ? (i + 1) % total : null)), [total])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (activeIndex === null) return
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [activeIndex, close, prev, next])

  return { activeIndex, open, close, prev, next }
}
