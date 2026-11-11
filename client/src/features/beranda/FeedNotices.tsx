import Button from "@/components/ui/Button";
import Notice from "@/components/ui/Notice";
import type { FeedView } from "./feed";

const wrap = "px-4 pt-3 sm:px-5";

export default function FeedNotices({ view, onRefresh }: { view: FeedView; onRefresh: () => void }) {
  if (view.state === "offline") {
    return (
      <div className={wrap}>
        <Notice tone="warning" title="Kamu sedang offline">
          Daftar ini dari pembaruan terakhir. Data diperbarui otomatis saat koneksi kembali.
        </Notice>
      </div>
    );
  }
  if (view.state === "cadangan") {
    return (
      <div className={wrap}>
        <Notice tone="info" icon="clock" title="Server BMKG sedang tidak merespons">
          Menampilkan data tersimpan. Gempa setelah jam itu belum tampil.
        </Notice>
      </div>
    );
  }
  if (view.state === "galat" || view.quakeUnavailable) {
    return (
      <div className={wrap}>
        <Notice
          tone="error"
          title="Data gempa BMKG belum bisa dimuat"
          action={
            <Button variant="secondary" icon="refresh" onClick={onRefresh}>
              Muat ulang
            </Button>
          }
        >
          Daftar di bawah belum mencakup gempa terkini, jadi bukan gambaran lengkap kondisi
          sebenarnya. Info resmi ada di bmkg.go.id.
        </Notice>
      </div>
    );
  }
  return null;
}
