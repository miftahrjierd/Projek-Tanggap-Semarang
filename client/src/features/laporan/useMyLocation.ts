import { useState } from "react";
import { inSemarang } from "@shared/semarang.js";

export type GeoState = "idle" | "mencari" | "ditolak" | "luar";

/** Ambil posisi GPS; hanya diterima bila berada di Kota Semarang. */
export default function useMyLocation(onFound: (lat: number, lng: number) => void) {
  const [geo, setGeo] = useState<GeoState>("idle");

  const locate = () => {
    if (!navigator.geolocation) return setGeo("ditolak");
    setGeo("mencari");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        if (!inSemarang(latitude, longitude)) return setGeo("luar");
        onFound(latitude, longitude);
        setGeo("idle");
      },
      () => setGeo("ditolak"),
      { timeout: 8000 },
    );
  };

  return { geo, locate };
}
