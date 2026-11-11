// Data awal: akun moderator pertama dan beberapa laporan contoh di Semarang.
// Hanya dijalankan bila tabelnya masih kosong.
import bcrypt from 'bcryptjs'
import { db } from './connection.js'
import { env } from '../config/env.js'

const minutesAgo = (m) => new Date(Date.now() - m * 60_000).toISOString()

const SAMPLE_REPORTS = [
  {
    hazard: 'banjir',
    lat: -6.9685,
    lng: 110.456,
    place: 'Jl. Kaligawe, Gayamsari',
    description: 'Genangan setinggi lutut orang dewasa di depan SPBU, kendaraan kecil tidak bisa lewat.',
    similar: 3,
    minutes: 18,
  },
  {
    hazard: 'longsor',
    lat: -7.072,
    lng: 110.343,
    place: 'Kel. Kandri, Gunungpati',
    description: 'Tebing di belakang rumah warga longsor sekitar 5 meter, dua rumah terdampak.',
    similar: 0,
    minutes: 42,
  },
  {
    hazard: 'angin',
    lat: -7.05,
    lng: 110.47,
    place: 'Sekitar Undip, Tembalang',
    description: 'Pohon besar tumbang menutup separuh jalan setelah angin kencang dan hujan deras.',
    similar: 1,
    minutes: 75,
  },
]

export function seedDatabase() {
  const adminCount = db.prepare('SELECT COUNT(*) AS n FROM admins').get().n
  if (adminCount === 0) {
    db.prepare('INSERT INTO admins (username, name, password_hash) VALUES (?, ?, ?)').run(
      env.adminUsername,
      'Moderator Tanggap',
      bcrypt.hashSync(env.adminPassword, 10),
    )
    console.log(`[seed] akun moderator dibuat: ${env.adminUsername}`)
  }

  const reportCount = db.prepare('SELECT COUNT(*) AS n FROM reports').get().n
  if (reportCount === 0) {
    const insert = db.prepare(
      `INSERT INTO reports (id, hazard, lat, lng, place, description, similar, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    SAMPLE_REPORTS.forEach((r, i) => {
      insert.run(`LP-${1001 + i}`, r.hazard, r.lat, r.lng, r.place, r.description, r.similar, minutesAgo(r.minutes))
    })
  }
}
