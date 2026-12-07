// Fork: paste a link, a list or a picture onto a list page; the AI suggests
// wishes, you check them, then they are added. Nothing is saved before "Add".
import { useEffect, useRef, useState } from 'react'
import { api, upload, V1 } from '../lib/api'
import type { List } from '../lib/types'
import { Icon } from './icons'
import { Spinner, useToast } from './ui'
import { useMoney } from './wish'

interface PasteItem { title: string; url: string; price: number; currency: string; price_guess: boolean; store: string; image_url: string; notes: string; from: 'link' | 'text' | 'picture' }
interface Row extends PasteItem { on: boolean }

/** Shrinks a picture to at most 1600 px as JPEG so the upload and the AI stay quick. */
async function shrink(file: File): Promise<{ dataURL: string; blob: File }> {
  const bmp = await createImageBitmap(file)
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  const dataURL = c.toDataURL('image/jpeg', 0.85)
  const blob = await (await fetch(dataURL)).blob()
  return { dataURL, blob: new File([blob], 'pasted.jpg', { type: 'image/jpeg' }) }
}

const typing = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))

export function PasteBox({ list, onAdded }: { list: List; onAdded: () => void }) {
  const { toast } = useToast()
  const money = useMoney()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState<'' | 'reading' | 'adding'>('')
  const [rows, setRows] = useState<Row[] | null>(null)
  const [warn, setWarn] = useState<string[]>([])
  const [drag, setDrag] = useState(false)
  const [shot, setShot] = useState<File | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const busyRef = useRef(false)

  const read = async (body: { text?: string; image?: string }) => {
    if (busyRef.current) return
    busyRef.current = true; setBusy('reading'); setWarn([])
    try {
      const r = await api.post<{ items: PasteItem[]; warnings: string[] }>(`${V1}/lists/${list.id}/paste`, body)
      if (!r.items.length) toast('Nothing to add found in that', 'err')
      setRows(r.items.length ? r.items.map(i => ({ ...i, on: true })) : null); setWarn(r.warnings || [])
    } catch (e) { toast((e as Error).message, 'err') } finally { busyRef.current = false; setBusy('') }
  }
  const readText = (t: string) => { if (t.trim()) { setShot(null); read({ text: t }) } }
  const readImage = async (f: File) => {
    try { const { dataURL, blob } = await shrink(f); setShot(blob); await read({ image: dataURL }) } catch { toast('Could not open that picture', 'err') }
  }

  // Cmd+V anywhere on the list page (outside a text field) reads the clipboard
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      if (typing(e.target) || document.querySelector('.modal, [role="dialog"]') || !e.clipboardData) return
      const img = Array.from(e.clipboardData.files).find(f => f.type.startsWith('image/'))
      if (img) { e.preventDefault(); readImage(img); return }
      const t = e.clipboardData.getData('text')
      if (t.trim()) { e.preventDefault(); setText(t); readText(t) }
    }
    document.addEventListener('paste', onPaste)
    return () => document.removeEventListener('paste', onPaste)
  }, [list.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDrag(false)
    const img = Array.from(e.dataTransfer.files).find(f => f.type.startsWith('image/'))
    if (img) { readImage(img); return }
    const t = e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text')
    if (t) { setText(t); readText(t) }
  }

  const chosen = rows?.filter(r => r.on && r.title.trim()) || []
  const add = async () => {
    setBusy('adding')
    const pics = chosen.filter(r => r.from === 'picture')
    let n = 0
    for (const r of chosen) {
      try {
        const w = await api.post<{ id: number }>(`${V1}/wishes`, {
          list_id: list.id, title: r.title.trim(), url: r.url, price: r.price, currency: r.currency, store: r.store, image_url: r.image_url,
          notes: [r.notes, r.price_guess && r.price ? 'Price is the AI’s guess.' : ''].filter(Boolean).join(' '), track_price: !!(r.url && r.price),
        })
        if (r.from === 'picture' && pics.length === 1 && shot) { try { await upload(`${V1}/wishes/${w.id}/photo`, 'file', shot) } catch { /* the wish is in; the photo can be added by hand */ } }
        n++
      } catch (e) { toast(`${r.title}: ${(e as Error).message}`, 'err') }
    }
    setBusy('')
    if (n) { toast(`Added ${n}`); setRows(null); setText(''); setShot(null); onAdded() }
  }
  const set = (i: number, p: Partial<Row>) => setRows(rs => rs && rs.map((r, j) => j === i ? { ...r, ...p } : r))

  if (rows) return (
    <div className="paste-box review">
      <div className="row"><b className="grow">Found {rows.length} — check them, then add</b><button type="button" className="btn sm ghost" onClick={() => { setRows(null); setShot(null) }}>Cancel</button></div>
      {warn.map(w => <div key={w} className="callout"><Icon name="info" size={15} /><span>{w}</span></div>)}
      <ul className="paste-rows">{rows.map((r, i) => (
        <li key={i} className={r.on ? '' : 'off'}>
          <input type="checkbox" checked={r.on} onChange={e => set(i, { on: e.target.checked })} aria-label="Add this one" />
          {r.image_url ? <img src={r.image_url} alt="" /> : <span className="ph"><Icon name={r.from === 'picture' ? 'sparkles' : r.from === 'link' ? 'link' : 'text'} size={16} /></span>}
          <div className="grow" style={{ minWidth: 0 }}>
            <input value={r.title} onChange={e => set(i, { title: e.target.value })} aria-label="Name" />
            <div className="muted small">{[r.price ? `${r.price_guess ? 'about ' : ''}${money(r.price, r.currency)}` : 'no price', r.store, r.notes].filter(Boolean).join(' · ')}</div>
          </div>
        </li>
      ))}</ul>
      <div className="row"><span className="spacer" /><button type="button" className="btn primary" disabled={!chosen.length || busy !== ''} onClick={add}>{busy === 'adding' ? <Spinner /> : <Icon name="plus" size={15} />}Add {chosen.length}</button></div>
    </div>
  )

  return (
    <div className={`paste-box ${drag ? 'drag' : ''}`} onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={onDrop}>
      <textarea rows={2} value={text} onChange={e => setText(e.target.value)} placeholder="Paste a link, a list or a picture (⌘V anywhere on this page), or drop one here"
        onPaste={e => { const img = Array.from(e.clipboardData.files).find(f => f.type.startsWith('image/')); if (img) { e.preventDefault(); readImage(img) } }}
        onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) readText(text) }} disabled={busy !== ''} />
      <div className="row">
        <button type="button" className="btn sm" onClick={() => fileRef.current?.click()} disabled={busy !== ''}><Icon name="upload" size={14} />Picture</button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) readImage(f) }} />
        <span className="muted xsmall grow">{busy === 'reading' ? <><Spinner size={12} /> Reading… pictures can take up to a minute</> : 'The AI suggests items; you check them before anything is added.'}</span>
        <button type="button" className="btn sm primary" disabled={!text.trim() || busy !== ''} onClick={() => readText(text)}><Icon name="sparkles" size={14} />Read</button>
      </div>
    </div>
  )
}
