import assert from 'node:assert/strict'
import test from 'node:test'
import { formatAgo, formatClock, minutesSince } from '../src/lib/format.ts'
import pickSituation from '../src/features/beranda/pickSituation.ts'

test('formatAgo & formatClock: format waktu lokal Indonesia (WIB)', () => {
  assert.equal(formatAgo(0), 'baru saja')
  assert.equal(formatAgo(12), '12 menit lalu')
  assert.equal(formatAgo(135), '2 jam lalu')
  assert.equal(formatAgo(60 * 50), '2 hari lalu')

  const clock = formatClock(new Date('2026-11-26T05:30:00Z'))
  assert.equal(clock, '12.30 WIB')

  const mins = minutesSince(new Date(Date.now() - 5 * 60_000).toISOString())
  assert.ok(mins >= 4 && mins <= 6)
})

test('pickSituation: urutkan kejadian berdasarkan tingkat bahaya tertinggi lalu terbaru', () => {
  const mk = (id: string, status: 'aman' | 'waspada' | 'siaga' | 'awas', minutesAgo: number) => ({
    id,
    hazard: 'banjir' as const,
    title: 'Banjir',
    place: 'Semarang',
    region: 'Kota Semarang',
    status,
    lat: -6.99,
    lng: 110.42,
    minutesAgo,
    source: 'Test',
    facts: [],
    guidance: [],
  })

  const picked = pickSituation([
    mk('1', 'waspada', 5),
    mk('2', 'awas', 40),
    mk('3', 'siaga', 10),
    mk('4', 'awas', 12),
  ])

  assert.deepEqual(
    picked.map((e) => e.id),
    ['4', '2', '3', '1'],
  )
})
