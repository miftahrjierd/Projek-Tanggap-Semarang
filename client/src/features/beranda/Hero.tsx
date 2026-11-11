import { Link, useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import { useEmergency } from "@/components/layout/EmergencyProvider";
import { EMERGENCY_NUMBERS } from "@/lib/constants";

// TODO: verifikasi — nomor diambil dari EMERGENCY_NUMBERS (dipakai EmergencyDialog), belum dicek ke sumber resmi.
const NATIONAL = EMERGENCY_NUMBERS[0];

const inline = "-my-2.5 inline-block py-2.5 font-bold text-primary underline underline-offset-4";

export default function Hero() {
  const navigate = useNavigate();
  const { open } = useEmergency();

  return (
    <div className="lg:col-span-5 lg:pt-4">
      <h1 className="text-[32px] leading-[1.15] sm:text-[40px] lg:text-[44px]">
        Pantau bencana di Kota Semarang dan laporkan kejadian di sekitarmu.
      </h1>
      <p className="mt-4 text-lg text-ink-2">
        Lihat gempa dan kejadian terbaru di Kota Semarang dan sekitarnya, kirim laporan dalam tiga
        langkah, atau hitung perkiraan kerugian rumahmu.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button size="lg" icon="pantau" onClick={() => navigate("/pantau")}>
          Buka peta
        </Button>
        <Button size="lg" variant="secondary" icon="lapor" onClick={() => navigate("/lapor")}>
          Kirim laporan
        </Button>
      </div>
      <p className="mt-5 text-ink-2">
        Butuh pertolongan sekarang?{" "}
        <a href={`tel:${NATIONAL.number}`} className="-my-2.5 inline-block py-2.5 font-bold text-ink underline underline-offset-4">
          Telepon {NATIONAL.number}
        </a>{" "}
        atau buka{" "}
        <button type="button" onClick={open} className={inline}>
          nomor darurat lain
        </button>
        . Sambil menunggu, ikuti{" "}
        <Link to="/panduan" className={inline}>
          panduan pertolongan pertama
        </Link>
        .
      </p>
    </div>
  );
}
