import type { ReactNode } from "react";
import type { IconName } from "@/components/icons/Icon";
import { POLL_MINUTES } from "./feed";

const link = "font-bold text-primary underline underline-offset-4";

export const LIMITS: { icon: IconName; title: string; body: ReactNode }[] = [
  {
    icon: "refresh",
    title: "Sumber data dan pembaruan",
    body: (
      <>
        Data gempa dan peringatan dini cuaca diambil dari BMKG dan diperbarui otomatis tiap{" "}
        {POLL_MINUTES} menit serta secara real-time saat laporan warga disetujui moderator.
        Kejadian simulasi tambahan selalu diberi label data contoh.
      </>
    ),
  },
  {
    icon: "waspada",
    title: "Arti status bahaya",
    body: (
      <>
        Status gempa dihitung oleh situs ini, bukan status resmi BMKG: berpotensi tsunami berarti
        Awas, M6 ke atas Siaga, M5 ke atas atau dirasakan IV MMI ke atas Waspada, selebihnya Aman.
      </>
    ),
  },
  {
    icon: "shield",
    title: "Verifikasi laporan warga",
    body: (
      <>
        Laporan warga tampil di peta setelah dicek moderator: lokasi, deskripsi, foto, dan laporan
        serupa di sekitarnya. Laporan yang ditolak tidak ditampilkan.
      </>
    ),
  },
  {
    icon: "hitung",
    title: "Batas kalkulator",
    body: (
      <>
        Perkiraan kasar, bukan penilaian resmi. Hasilnya dihitung dari luas, jenis bangunan, dan
        tingkat kerusakan dengan biaya contoh. Untuk penilaian resmi, hubungi BPBD Kota Semarang.
      </>
    ),
  },
  {
    icon: "panduan",
    title: "Asisten pertolongan pertama",
    body: (
      <>
        Jawaban disusun dari panduan pertolongan pertama untuk orang awam dan bisa keliru,
        termasuk jawaban AI. Bukan pengganti tenaga medis. Saat kondisi berat, telepon 112 lebih
        dulu.
      </>
    ),
  },
  {
    icon: "info",
    title: "Bukan kanal resmi",
    body: (
      <>
        Tanggap Semarang adalah projek tugas kuliah, bukan kanal resmi pemerintah. Untuk informasi
        resmi, buka{" "}
        <a href="https://www.bmkg.go.id" className={link} rel="noopener" target="_blank">
          bmkg.go.id
        </a>{" "}
        untuk gempa, cuaca, dan tsunami, serta{" "}
        <a href="https://bnpb.go.id" className={link} rel="noopener" target="_blank">
          bnpb.go.id
        </a>{" "}
        untuk penanggulangan bencana.
      </>
    ),
  },
];
