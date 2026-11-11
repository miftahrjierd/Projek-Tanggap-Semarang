// Hapus database lalu buat ulang dari data awal:  npm run seed:reset
import fs from 'node:fs'
import { env } from '../config/env.js'

for (const suffix of ['', '-wal', '-shm']) fs.rmSync(env.dbFile + suffix, { force: true })

const { createSchema } = await import('./schema.js')
const { seedDatabase } = await import('./seed.js')
createSchema()
seedDatabase()
console.log('Database dibuat ulang dari data awal.')
