import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/* Every destination is a plain #name, so links work from any folder on any host.
   Page names open a page; everything else is a section of the homepage. */
export const PAGES = ['maestroville', 'court-crystals', 'solform', 'showcase'] as const
export type PageId = (typeof PAGES)[number]
export type View = 'home' | PageId

const currentHash = () => window.location.hash.slice(1)
const viewOf = (hash: string): View =>
  (PAGES as readonly string[]).includes(hash) ? (hash as PageId) : 'home'

// The braces matter: newer browsers return a Promise from scrollTo, and an effect must not return one.
const jump = (y: number): void => { window.scrollTo({ top: y, behavior: 'instant' }) }

export function useRoute() {
  const [hash, setHash] = useState(currentHash)
  const view = viewOf(hash)
  const viewRef = useRef(view)
  const clicked = useRef(false)
  const homeY = useRef<number | null>(null)
  const restore = useRef(false)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="#"]')) clicked.current = true
    }
    const onHash = () => {
      const next = viewOf(currentHash())
      if (viewRef.current === 'home' && next !== 'home') homeY.current = window.scrollY
      // Going "back" to the homepage returns to where the visitor left it.
      restore.current = !clicked.current && viewRef.current !== 'home' && next === 'home'
      clicked.current = false
      setHash(currentHash())
    }
    document.addEventListener('click', onClick, true)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  useLayoutEffect(() => {
    const changed = viewRef.current !== view
    viewRef.current = view
    if (view !== 'home') { jump(0); return }
    if (restore.current && homeY.current !== null) {
      restore.current = false
      jump(homeY.current)
      return
    }
    const el = hash ? document.getElementById(hash) : null
    if (el) el.scrollIntoView({ behavior: changed ? 'instant' : 'smooth' })
    else if (changed) jump(0)
  }, [hash, view])

  return view
}
