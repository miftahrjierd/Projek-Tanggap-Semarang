import type { Ref } from "react";
import Icon from "@/components/icons/Icon";
import Button from "@/components/ui/Button";

type Props = {
  sent: "terkirim" | "antre";
  reportId: string;
  hadPhoto: boolean;
  headingRef: Ref<HTMLHeadingElement>;
  onMap: () => void;
  onAnother: () => void;
};

export default function SuccessView({ sent, reportId, hadPhoto, headingRef, onMap, onAnother }: Props) {
  const sentOk = sent === "terkirim";
  return (
    <div className="max-w-[640px] animate-[dialog-in_200ms_ease-out]">
      <span
        className={`grid size-12 place-items-center rounded-full ${
          sentOk ? "bg-aman-tint text-aman" : "bg-waspada-tint text-waspada-text"
        }`}
      >
        <Icon name={sentOk ? "check" : "offline"} size={26} />
      </span>
      <h2 ref={headingRef} tabIndex={-1} className="mt-4 text-[28px] outline-none">
        {sentOk ? "Laporan terkirim" : "Laporan disimpan di perangkat"}
      </h2>
      <p className="mt-2 text-lg">
        {sentOk
          ? `Nomor laporan ${reportId}. Simpan nomor ini untuk melacak statusnya di halaman Lapor. Laporan tampil di peta setelah disetujui moderator.`
          : "Kamu sedang offline. Laporan dikirim otomatis saat koneksi kembali. Jangan hapus data browser sampai laporan terkirim."}
      </p>
      {!sentOk && hadPhoto && (
        <p className="mt-3 text-ink-2">
          Foto ikut tersimpan di perangkat dan akan otomatis terkirim bersama laporan saat online.
        </p>
      )}
      <p className="mt-3 text-ink-2">Butuh pertolongan sekarang? Jangan tunggu moderasi, hubungi 112.</p>
      <div className="mt-6 flex gap-3">
        <Button onClick={onMap} icon="pantau">
          Lihat peta
        </Button>
        <Button variant="secondary" onClick={onAnother}>
          Kirim laporan lain
        </Button>
      </div>
    </div>
  );
}
