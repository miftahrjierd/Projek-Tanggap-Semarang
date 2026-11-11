import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useEventsContext } from './EventsProvider'

/** State halaman Pantau: filter, kejadian terpilih (?id=), dan daftar yang tampil. */
export function usePantau() {
  const feed = useEventsContext()
  const [params, setParams] = useSearchParams()
  const [hazard, setHazard] = useState('semua')
  const [status, setStatus] = useState('semua')

  const visible = useMemo(() => {
    if (feed.state === 'kosong' || feed.state === 'memuat') return []
    return feed.events.filter(
      (e) => (hazard === 'semua' || e.hazard === hazard) && (status === 'semua' || e.status === status),
    )
  }, [feed.events, feed.state, hazard, status])

  const selectedId = params.get('id')
  const selected = visible.find((e) => e.id === selectedId) ?? null

  const select = (id: string | null) => {
    const next = new URLSearchParams(params)
    if (id) next.set('id', id)
    else next.delete('id')
    setParams(next, { replace: true })
  }

  return { feed, hazard, setHazard, status, setStatus, visible, selected, selectedId, select }
}
