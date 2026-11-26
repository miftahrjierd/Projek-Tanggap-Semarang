import { useEffect, useState } from 'react'
import { SEMARANG_PLACES } from '@shared/semarang.js'
import Icon from '@/components/icons/Icon'
import { Input } from '@/components/ui/Field'
import useOnline from './useOnline'

type Place = { name: string; lat: number; lng: number }

/** Cari tempat, jalan, atau kelurahan di Semarang (Nominatim + fallback lokal). */
export default function PlaceSearch({ onPick }: { onPick: (p: Place) => void }) {
  const online = useOnline()
  const [query, setQuery] = useState('')
  const [matches, setMatches] = useState<Place[]>([])
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) {
      setMatches([])
      setSearching(false)
      return
    }

    const localHits = (SEMARANG_PLACES as Place[]).filter((p) =>
      p.name.toLowerCase().includes(q.toLowerCase()),
    )

    if (!online) {
      setMatches(localHits)
      return
    }

    const controller = new AbortController()
    const timer = setTimeout(async () => {
      setSearching(true)
      try {
        // viewbox Semarang: west=110.2, north=-6.85, east=110.8, south=-7.55
        const url =
          `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&countrycodes=id` +
          `&viewbox=110.2,-6.85,110.8,-7.55&bounded=1&q=${encodeURIComponent(q + ' Semarang')}`
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { 'Accept-Language': 'id' },
        })
        if (!res.ok) throw new Error('Gagal mencari lokasi')
        const data: Array<{ display_name: string; lat: string; lon: string }> = await res.json()
        const remoteHits: Place[] = data.map((item) => ({
          name: item.display_name.split(',').slice(0, 3).join(','),
          lat: Number(item.lat),
          lng: Number(item.lon),
        }))
        setMatches(remoteHits.length > 0 ? remoteHits : localHits)
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setMatches(localHits)
        }
      } finally {
        setSearching(false)
      }
    }, 350)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, online])

  return (
    <div className="relative">
      <Input
        label="Cari tempat, jalan, atau kelurahan di Semarang"
        placeholder="Contoh: Lawang Sewu, Gunungpati, UNNES, Simpang Lima"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
      />
      {searching && <p className="mt-1 text-sm text-ink-2">Mencari lokasi di Semarang…</p>}
      {matches.length > 0 && (
        <ul className="mt-1 max-h-60 overflow-y-auto rounded-input border border-line bg-surface">
          {matches.map((m, idx) => (
            <li key={`${m.name}-${idx}`} className="border-b border-line last:border-b-0">
              <button
                type="button"
                className="flex min-h-11 w-full items-center gap-2 px-3 py-2 text-left hover:bg-bg"
                onClick={() => {
                  onPick(m)
                  setQuery('')
                  setMatches([])
                }}
              >
                <Icon name="pin" size={18} className="shrink-0 text-ink-2" />
                <span>{m.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
