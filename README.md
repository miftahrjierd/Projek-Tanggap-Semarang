# Tanggap Semarang

Situs informasi dan respons bencana untuk Kota Semarang. JavaScript fullstack.

| Lapisan | Teknologi |
|---|---|
| Frontend (`client/`) | React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Leaflet |
| Backend (`server/`) | Node.js, Express 5, SQLite (`node:sqlite` bawaan Node 22.5+), JWT, multer |
| Chatbot | LLM lewat API kompatibel OpenAI (bawaan Gemini), jawaban streaming (SSE) |
| Bersama (`shared/`) | Batas wilayah Semarang dan basis panduan pertolongan pertama |

## Menjalankan

```bash
npm install
cp server/.env.example server/.env   # isi JWT_SECRET, ADMIN_PASSWORD, dan (opsional) APP_LLM_API_KEY
npm run dev                          # frontend http://localhost:5173, backend :4000
```

Produksi: `npm run build` lalu `npm start` (Express melayani `client/dist` dan `/api` di port 4000).
Reset data: `npm run seed:reset`.

Akun moderator dibuat otomatis saat database kosong, dari `ADMIN_USERNAME` dan `ADMIN_PASSWORD`
(bawaan `admin` / `admin123`, WAJIB diganti). Halaman moderator: `/admin/masuk`.

## Struktur (satu fitur = satu folder)

```
client/src/
  app/            App.tsx (provider), routes.tsx
  features/       auth, beranda, kejadian (Pantau), laporan, moderasi, panduan (chatbot), hitung
  components/     ui/ (Button, Field, ...), layout/ (NavBar, AdminLayout, ...), map/, icons/
  lib/            http.ts, types.ts, format.ts, constants.ts
server/src/
  index.js, app.js, config/, db/, middleware/, utils/
  modules/        auth, kejadian, laporan, asisten
                  (tiap modul: routes -> controller -> service -> repository, + validation)
shared/           semarang.js, firstaid/
```

## Endpoint

| Metode | Alamat | Akses | Fungsi |
|---|---|---|---|
| GET | `/api/events` | publik | Gempa BMKG dekat Semarang + laporan disetujui + data contoh |
| POST | `/api/reports` | publik | Kirim laporan (multipart, foto opsional) |
| GET/POST | `/api/assistant`, `/api/assistant/stream` | publik | Status AI, tanya chatbot (biasa / streaming) |
| POST | `/api/auth/login` | publik | Masuk moderator, mengembalikan JWT |
| GET | `/api/auth/me` | moderator | Cek sesi |
| GET | `/api/admin/reports?status=` | moderator | Antrean laporan |
| GET | `/api/admin/reports/counts` | moderator | Jumlah per status |
| PATCH | `/api/admin/reports/:id` | moderator | Setujui, tolak (wajib alasan), urungkan |

## Batasan yang perlu diketahui

- Kejadian selain gempa BMKG dan laporan warga adalah data contoh, selalu diberi label.
- Gempa BMKG hanya ditampilkan bila pusatnya dalam radius 150 km dari Semarang.
- Isi panduan pertolongan pertama dan nomor darurat belum diverifikasi (`TODO: verifikasi`).
- Jawaban AI bisa keliru; riwayat percakapan hanya tersimpan di browser (`sessionStorage`).
- Antrean offline di halaman Lapor tidak menyimpan foto.
