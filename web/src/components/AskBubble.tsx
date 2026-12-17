import { useEffect } from 'react'
import { useApp } from '../lib/app-context'

/**
 * Fork: the Ask bubble from taylor-portal (portal-nav.js, copied here by its scripts/sync-nav.sh), without the app
 * switcher. Only for the admin: Ask reads one person's notes and messages, and Notes refuses everyone else anyway.
 */
export function AskBubble() {
  const { user, theme } = useApp()
  const admin = user?.role === 'admin'
  useEffect(() => {
    const src = document.querySelector<HTMLMetaElement>('meta[name="portal-nav"]')?.content
    if (!admin || !src) return
    if (!document.querySelector(`script[src="${src}"]`)) document.head.append(Object.assign(document.createElement('script'), { src }))
    const nav = document.createElement('portal-nav')
    nav.setAttribute('pill', 'off')
    document.body.append(nav)
    return () => { nav.remove(); document.getElementById('portal-ask')?.remove() }
  }, [admin, theme])
  return null
}
