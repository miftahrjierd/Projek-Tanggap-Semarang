// Satu koneksi SQLite untuk seluruh server. Memakai modul bawaan Node (node:sqlite).
import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { env } from '../config/env.js'

fs.mkdirSync(path.dirname(env.dbFile), { recursive: true })

export const db = new DatabaseSync(env.dbFile)
db.exec('PRAGMA journal_mode = WAL')
db.exec('PRAGMA foreign_keys = ON')
