import Button from "@/components/ui/Button";
import Notice from "@/components/ui/Notice";
import MapView from "@/components/map/MapView";
import PlaceSearch from "./PlaceSearch";
import useMyLocation from "./useMyLocation";
import type { Draft } from "./laporan.types";

export default function StepLokasi({
  draft,
  update,
}: {
  draft: Draft;
  update: (d: Partial<Draft>) => void;
}) {
  const { geo, locate } = useMyLocation((lat, lng) =>
    update({ pin: [lat, lng], placeName: "Lokasimu saat ini" }),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" icon="locate" onClick={locate} disabled={geo === "mencari"}>
          {geo === "mencari" ? "Mencari lokasimu…" : "Gunakan lokasi saya"}
        </Button>
        <span className="text-ink-2">atau klik peta untuk menandai lokasi</span>
      </div>
      {geo === "ditolak" && (
        <Notice tone="warning" icon="pin" title="Lokasi tidak bisa diambil">
          Izin lokasi ditolak atau GPS tidak aktif. Klik peta untuk menandai lokasi, atau cari
          nama kelurahan di bawah.
        </Notice>
      )}
      {geo === "luar" && (
        <Notice tone="warning" icon="pin" title="Lokasimu di luar Kota Semarang">
          Aplikasi ini hanya menerima laporan di Kota Semarang. Klik peta untuk menandai lokasi,
          atau cari nama kelurahan di bawah.
        </Notice>
      )}
      <MapView
        className="h-[280px] overflow-hidden rounded-panel border border-line sm:h-[380px]"
        label="Peta untuk menandai lokasi kejadian. Klik untuk memasang penanda."
        focusZoom={14}
        pin={draft.pin}
        onPick={(lat: number, lng: number) =>
          update({ pin: [lat, lng], placeName: "Titik yang kamu tandai" })
        }
      />
      <p className="text-ink-2" aria-live="polite">
        {draft.pin
          ? `${draft.placeName} · ${draft.pin[0].toFixed(4)}, ${draft.pin[1].toFixed(4)}`
          : "Belum ada lokasi yang ditandai."}
      </p>
      <PlaceSearch onPick={(m) => update({ pin: [m.lat, m.lng], placeName: m.name })} />
    </div>
  );
}
