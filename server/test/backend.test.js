import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test, { after } from 'node:test'

// Pakai database temporer agar test tidak menyentuh tanggap.db produksi/dev.
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tanggap-test-'))
process.env.DB_FILE = path.join(tmpDir, 'test.db')
process.env.ADMIN_USERNAME = 'admin_test'
process.env.ADMIN_PASSWORD = 'password123'
process.env.JWT_SECRET = 'test-secret-key-untuk-pengujian-otomatis'

const { inSemarang, nearSemarang, distanceKm } = await import('../../shared/semarang.js')
const { SEMARANG_FACILITIES } = await import('../../shared/facilities.js')
const { findGuides, isUrgent } = await import('../../shared/firstaid/match.js')
const { createSchema } = await import('../src/db/schema.js')
const { seedDatabase } = await import('../src/db/seed.js')
const { db } = await import('../src/db/connection.js')
const { parseBmkgWeatherRss } = await import('../src/modules/kejadian/bmkg.weather.js')
const { listAuditLogs } = await import('../src/modules/auth/auth.repository.js')
const {
  login,
  verifyToken,
  logoutToken,
  changePassword,
  addAdmin,
  listAllAdmins,
  removeAdmin,
} = await import('../src/modules/auth/auth.service.js')
const {
  createReport,
  getPublicReportStatus,
  decide,
  countsForAdmin,
  approvedAsEvents,
  statsForAdmin,
  exportReportsCsv,
} = await import('../src/modules/laporan/laporan.service.js')

createSchema()
seedDatabase()

after(() => {
  db.close()
  fs.rmSync(tmpDir, { recursive: true, force: true })
})

test('shared/semarang & facilities: batas wilayah dan semua titik posko/faskes valid di Semarang', () => {
  assert.equal(inSemarang(-6.9904, 110.4229), true)
  assert.equal(inSemarang(-6.2, 106.8), false)
  assert.equal(nearSemarang(-7.0, 110.4), true)
  assert.ok(distanceKm(-6.99, 110.42, -6.99, 110.42) < 0.001)
  assert.ok(SEMARANG_FACILITIES.length >= 6)
  for (const f of SEMARANG_FACILITIES) {
    assert.equal(inSemarang(f.lat, f.lng), true, `Fasilitas ${f.name} harus di dalam batas Semarang`)
  }
})

test('shared/firstaid: deteksi tanda darurat dan pencocokan panduan', () => {
  assert.equal(isUrgent('Ada orang tidak sadar dan tidak bernapas'), true)
  assert.equal(isUrgent('Air mulai masuk rumah setinggi mata kaki'), false)
  const guides = findGuides('tangan melepuh kena air panas')
  assert.ok(guides.length > 0)
})

test('bmkg.weather: parsing peringatan dini cuaca BMKG untuk Semarang', () => {
  const sampleXml = `
    <rss><channel>
      <item>
        <title>Peringatan Dini Cuaca Jawa Tengah</title>
        <description><![CDATA[Hujan lebat disertai angin kencang berpotensi di Kota Semarang dan sekitarnya.]]></description>
        <pubDate>Thu, 26 Nov 2026 06:00:00 GMT</pubDate>
      </item>
      <item>
        <title>Peringatan Dini Cuaca Bali</title>
        <description>Hujan sedang di Denpasar.</description>
      </item>
    </channel></rss>`
  const alerts = parseBmkgWeatherRss(sampleXml)
  assert.equal(alerts.length, 1)
  assert.equal(alerts[0].source, 'BMKG Nowcast')
  assert.equal(alerts[0].status, 'siaga')
})

test('auth: login, revoke saat logout, ganti sandi, dan multi-moderator CRUD', () => {
  const session = login('admin_test', 'password123')
  assert.equal(session.admin.username, 'admin_test')
  assert.equal(verifyToken(session.token)?.id, session.admin.id)

  logoutToken(session.token)
  assert.equal(verifyToken(session.token), null)

  changePassword(session.admin.id, 'password123', 'sandibaru123')
  assert.throws(() => login('admin_test', 'password123'))
  const nextSession = login('admin_test', 'sandibaru123')
  assert.equal(nextSession.admin.username, 'admin_test')

  // Multi-moderator: tambah akun baru, cegah hapus diri sendiri, lalu hapus akun baru.
  const second = addAdmin(session.admin.id, {
    username: 'petugas_2',
    name: 'Petugas BPBD',
    password: 'petugaspassword',
  })
  assert.equal(listAllAdmins().length, 2)
  assert.throws(() => removeAdmin(session.admin.id, session.admin.id))
  removeAdmin(session.admin.id, second.id)
  assert.equal(listAllAdmins().length, 1)
})

test('laporan: kirim, lacak publik, moderasi, selesai, statistik, ekspor CSV aman, dan audit log', () => {
  assert.throws(() =>
    createReport({
      hazard: 'banjir',
      lat: -6.2,
      lng: 106.8,
      place: 'Jakarta',
      description: 'Genangan air tinggi di jalan utama kota.',
      phone: '',
    }),
  )

  const created = createReport({
    hazard: 'banjir',
    lat: -6.9904,
    lng: 110.4229,
    place: '=Simpang Lima',
    description: 'Air menggenang setinggi betis di sekitar lapangan.',
    phone: '081234567890',
  })
  assert.match(created.id, /^LP-\d+$/)

  const tracked = getPublicReportStatus(created.id.toLowerCase())
  assert.equal(tracked.id, created.id)
  assert.equal(tracked.status, 'menunggu')
  assert.equal('phone' in tracked, false)

  const approved = decide(created.id, { status: 'disetujui', severity: 'awas' }, 1)
  assert.equal(approved.status, 'disetujui')
  assert.equal(approved.severity, 'awas')
  assert.equal(approved.phone, '081234567890')
  assert.ok(approvedAsEvents().some((e) => e.id === created.id && e.status === 'awas'))

  const resolved = decide(created.id, { status: 'selesai' }, 1)
  assert.equal(resolved.status, 'selesai')
  assert.equal(approvedAsEvents().some((e) => e.id === created.id), false)

  const counts = countsForAdmin()
  assert.ok(counts.selesai >= 1)

  const stats = statsForAdmin()
  assert.ok(stats.total >= 4)
  assert.ok(stats.byHazard.some((h) => h.id === 'banjir' && h.count >= 2))

  // Ekspor CSV wajib punya BOM UTF-8 dan melindungi dari formula injection (=Simpang Lima -> '=Simpang Lima).
  const csv = exportReportsCsv()
  assert.ok(csv.startsWith('\uFEFF'))
  assert.ok(csv.includes(`"'=Simpang Lima"`))

  const logs = listAuditLogs(15)
  assert.ok(logs.some((l) => l.action === 'laporan_disetujui' && l.targetId === created.id))
  assert.ok(logs.some((l) => l.action === 'laporan_selesai' && l.targetId === created.id))
  assert.ok(logs.some((l) => l.action === 'tambah_moderator' && l.targetId === 'petugas_2'))
})

test('auth security: 5x gagal login mengunci akun sementara (429) dan tercatat di audit log', () => {
  for (let i = 0; i < 4; i++) {
    assert.throws(() => login('admin_test', 'salah-terus'), { status: 401 })
  }
  // Percobaan ke-5 langsung mengunci akun (429)
  assert.throws(() => login('admin_test', 'salah-terus'), { status: 429 })
  // Bahkan dengan password yang benar, akun tetap terkunci sementara
  assert.throws(() => login('admin_test', 'sandibaru123'), { status: 429 })

  const logs = listAuditLogs(10)
  assert.ok(logs.some((l) => l.action === 'login_gagal' && l.targetId === 'admin_test'))
})
