import { ApiError } from "@/lib/http";
import { createReport } from "./laporan.api";
import type { NewReport } from "./laporan.types";

// Antrean laporan saat offline: disimpan di perangkat, dikirim saat koneksi kembali.
// Foto tidak ikut disimpan (File tidak bisa masuk localStorage).
const QUEUE_KEY = "tanggap-antrean-laporan";

function readQueue(): NewReport[] {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function queueReport(data: NewReport) {
  localStorage.setItem(QUEUE_KEY, JSON.stringify([...readQueue(), data]));
}

let flushing = false;

/** Kirim semua laporan yang tertunda. Dipanggil saat browser kembali online. */
export async function flushReportQueue() {
  if (flushing) return;
  flushing = true;
  try {
    const failed: NewReport[] = [];
    for (const report of readQueue()) {
      try {
        await createReport(report);
      } catch (err) {
        // Data yang ditolak server (400-an, kecuali 429) tidak akan berhasil bila diulang.
        const rejected =
          err instanceof ApiError && err.status < 500 && err.status !== 429;
        if (!rejected) failed.push(report);
      }
    }
    localStorage.setItem(QUEUE_KEY, JSON.stringify(failed));
  } finally {
    flushing = false;
  }
}
