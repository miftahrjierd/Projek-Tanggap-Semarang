import { ApiError } from '@/lib/http'
import { createReport } from './laporan.api'
import type { NewReport } from './laporan.types'

// Antrean laporan saat offline menggunakan IndexedDB agar foto (File) ikut tersimpan.
const DB_NAME = 'tanggap-offline-db'
const STORE_NAME = 'reports'
const LEGACY_QUEUE_KEY = 'tanggap-antrean-laporan'

type QueuedItem = {
  id?: number
  report: NewReport
  photo: File | null
  createdAt: string
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE_NAME)) {
        req.result.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function listQueued(): Promise<QueuedItem[]> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const req = tx.objectStore(STORE_NAME).getAll()
    req.onsuccess = () => resolve(req.result as QueuedItem[])
    req.onerror = () => reject(req.error)
  })
}

async function deleteQueued(id: number): Promise<void> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

/** Simpan laporan beserta fotonya ke IndexedDB saat offline. */
export async function queueReport(data: NewReport, photo: File | null = null): Promise<void> {
  try {
    const db = await openDb()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).add({
        report: data,
        photo: photo ?? null,
        createdAt: new Date().toISOString(),
      } satisfies QueuedItem)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // Fallback ke localStorage (tanpa foto) bila IndexedDB tidak tersedia.
    const prev = JSON.parse(localStorage.getItem(LEGACY_QUEUE_KEY) ?? '[]') as NewReport[]
    localStorage.setItem(LEGACY_QUEUE_KEY, JSON.stringify([...prev, data]))
  }
}

let flushing = false

/** Kirim semua laporan (termasuk foto) yang tertunda saat koneksi kembali online. */
export async function flushReportQueue() {
  if (flushing) return
  flushing = true
  try {
    // 1. Kirim antrean IndexedDB (beserta foto).
    try {
      for (const item of await listQueued()) {
        try {
          await createReport(item.report, item.photo)
          if (item.id !== undefined) await deleteQueued(item.id)
        } catch (err) {
          const rejected = err instanceof ApiError && err.status < 500 && err.status !== 429
          if (rejected && item.id !== undefined) await deleteQueued(item.id)
        }
      }
    } catch {
      // Abaikan bila IndexedDB tidak tersedia di lingkungan ini.
    }

    // 2. Kuras sisa antrean legacy di localStorage bila ada.
    let legacy: NewReport[] = []
    try {
      legacy = JSON.parse(localStorage.getItem(LEGACY_QUEUE_KEY) ?? '[]')
    } catch {
      legacy = []
    }
    if (legacy.length > 0) {
      const failed: NewReport[] = []
      for (const report of legacy) {
        try {
          await createReport(report)
        } catch (err) {
          const rejected = err instanceof ApiError && err.status < 500 && err.status !== 429
          if (!rejected) failed.push(report)
        }
      }
      localStorage.setItem(LEGACY_QUEUE_KEY, JSON.stringify(failed))
    }
  } finally {
    flushing = false
  }
}
