# Tanggap Semarang

Situs informasi dan respons bencana untuk Kota Semarang (JavaScript/TypeScript fullstack, PWA).

| Lapisan | Teknologi |
|---|---|
| Frontend (`client/`) | React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Leaflet, PWA (Service Worker + Manifest), IndexedDB |
| Backend (`server/`) | Node.js 22+, Express 5, SQLite (`node:sqlite`), JWT via cookie `HttpOnly` + revoke logout, SSE real-time, multer + cek magic bytes |
| Chatbot | LLM lewat API kompatibel OpenAI (bawaan Gemini), jawaban streaming (SSE) + fallback panduan lokal |
| Bersama (`shared/`) | Batas wilayah Semarang, lokasi posko/faskes darurat Semarang, dan basis panduan pertolongan pertama |

## Fitur Utama

- **Pantau (`/pantau`):** peta interaktif Kota Semarang berisi gempa BMKG (radius 150 km), peringatan dini cuaca BMKG (Nowcast), laporan warga terverifikasi (real-time SSE), layer **Posko Evakuasi & Faskes** toggleable, dan notifikasi browser opt-in untuk status **Awas**.
- **Lapor (`/lapor`):** kirim laporan 3 langkah dengan pencarian lokasi Nominatim + fallback lokal, upload foto (validasi magic bytes), antrean offline **IndexedDB yang ikut menyimpan foto**, serta panel **Lacak Status Laporan** (`LP-xxxx`).
- **Hitung (`/hitung`):** kalkulator perkiraan kasar kerugian rumah pascabencana.
- **Panduan (`/panduan`):** chatbot P3K streaming + daftar topik panduan offline.
- **Moderasi (`/admin/moderasi`):** login moderator via cookie `HttpOnly`, tampilan foto & kontak pelapor, pilihan tingkat bahaya (`Waspada` / `Siaga` / `Awas`), status **`Selesai ditangani`**, real-time SSE, **Statistik & Ekspor CSV**, **Manajemen Multi-Moderator**, **Log Audit**, dan **Ganti Sandi**.

## Menjalankan

```bash
npm install
cp server/.env.example server/.env   # isi JWT_SECRET, ADMIN_PASSWORD, dan (opsional) APP_LLM_API_KEY
npm run dev                          # frontend http://localhost:5173, backend :4000
```

- **Uji otomatis:** `npm test` (menjalankan test server + shared + client via `node:test`).
- **Produksi:** `npm run build` lalu `npm start` (Express melayani `client/dist` dan `/api` di port 4000).
- **Docker:** `docker build -t tanggap-semarang .` (tersedia `VOLUME` persisten untuk `/app/server/data` dan `/app/server/uploads`).
- **Reset data:** `npm run seed:reset`.

Akun moderator pertama dibuat otomatis saat database kosong dari `ADMIN_USERNAME` dan `ADMIN_PASSWORD` di `server/.env`. Halaman masuk moderator: `/admin/masuk`.

## Struktur (satu fitur = satu folder)

```
client/
  public/         favicon.svg, manifest.webmanifest, sw.js, logos/
  src/
    app/          App.tsx (provider), routes.tsx
    features/     auth, beranda, kejadian (Pantau), laporan, moderasi, panduan (chatbot), hitung
    components/   ui/ (DisasterCard, Button, Dialog, ...), layout/ (NavBar, AdminLayout, ...), map/, icons/
    lib/          http.ts, types.ts, format.ts, constants.ts
  test/           client.test.ts
server/
  src/
    index.js, app.js, config/, db/, middleware/, utils/ (cookies, realtime, httpError)
    modules/      auth, kejadian, laporan, asisten
  test/           backend.test.js
shared/           semarang.js, facilities.js, firstaid/
```

## Endpoint

| Metode | Alamat | Akses | Fungsi |
|---|---|---|---|
| GET | `/api/events`, `/api/events/stream` | publik | Kejadian BMKG (gempa & cuaca) + laporan disetujui + SSE real-time |
| POST | `/api/reports` | publik | Kirim laporan (multipart, foto opsional + cek magic bytes) |
| GET | `/api/reports/:id` | publik | Lacak status laporan berdasarkan ID (`LP-xxxx`, tanpa data pribadi) |
| GET | `/uploads/:file` | bersyarat | Foto laporan `disetujui` (publik) atau lainnya (khusus moderator) |
| GET/POST | `/api/assistant`, `/api/assistant/stream` | publik | Status AI, tanya chatbot (biasa / streaming SSE) |
| POST | `/api/auth/login`, `/api/auth/logout` | publik / mod | Masuk (cookie `HttpOnly`) dan keluar (revoke token JWT) |
| GET | `/api/auth/me` | moderator | Cek sesi aktif |
| POST | `/api/auth/password` | moderator | Ganti kata sandi akun sendiri |
| GET/POST/DELETE | `/api/auth/admins`, `/api/auth/admins/:id` | moderator | Daftar, tambah, dan hapus akun moderator |
| GET | `/api/admin/reports?status=` | moderator | Antrean laporan (`menunggu`, `disetujui`, `selesai`, `ditolak`) |
| GET | `/api/admin/reports/counts`, `/stats`, `/export`, `/audit`, `/stream` | moderator | Rekap jumlah, statistik, ekspor CSV, log audit, dan SSE antrean |
| PATCH | `/api/admin/reports/:id` | moderator | Setujui (+ tingkat bahaya), tandai selesai, tolak, atau kembalikan |

## Batasan yang perlu diketahui

- Projek ini merupakan projek tugas kuliah, bukan kanal resmi pemerintah.
- Gempa BMKG difilter dalam radius 150 km dari Semarang; kejadian simulasi tambahan selalu diberi label data contoh.
- Jawaban AI dapat keliru dan bukan pengganti tenaga medis; untuk darurat nyawa segera hubungi **112**.
