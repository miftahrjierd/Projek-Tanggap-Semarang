import { useEffect, useRef, useState } from "react";
import type { Draft } from "./laporan.types";

export const EMPTY_DRAFT: Draft = {
  hazard: null,
  pin: null,
  placeName: "",
  description: "",
  phone: "",
};
const KEY = "tanggap-draft-laporan";

/** Draft form yang tersimpan otomatis di localStorage. */
export default function useReportDraft() {
  const [draft, setDraft] = useState<Draft>(() => {
    try {
      return { ...EMPTY_DRAFT, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
    } catch {
      return EMPTY_DRAFT;
    }
  });
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    localStorage.setItem(KEY, JSON.stringify(draft));
    setSavedAt(new Date());
  }, [draft]);

  const update = (d: Partial<Draft>) => setDraft((x) => ({ ...x, ...d }));

  const clear = () => {
    setDraft(EMPTY_DRAFT);
    localStorage.removeItem(KEY);
    setSavedAt(null);
  };

  /** Hapus draft di penyimpanan tanpa mengosongkan form (setelah terkirim/antre). */
  const forget = () => localStorage.removeItem(KEY);

  return { draft, update, savedAt, clear, forget };
}
