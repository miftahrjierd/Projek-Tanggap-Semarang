import { useState } from "react";
import { createReport } from "./laporan.api";
import { queueReport } from "./offlineQueue";
import type { Draft, NewReport, SentState } from "./laporan.types";

type Options = {
  draft: Draft;
  photo: File | null;
  online: boolean;
  onStored: () => void;
};

/** Kirim laporan; bila offline atau koneksi putus, simpan ke antrean (tanpa foto). */
export default function useSubmitReport({ draft, photo, online, onStored }: Options) {
  const [error, setError] = useState("");
  const [sent, setSent] = useState<SentState>(null);
  const [sending, setSending] = useState(false);
  const [reportId, setReportId] = useState("");

  const queue = async (report: NewReport) => {
    await queueReport(report, photo);
    onStored();
    setSent("antre");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.description.trim().length < 10)
      return setError("Tulis minimal satu kalimat tentang apa yang kamu lihat.");
    if (!draft.hazard || !draft.pin) return;

    const report: NewReport = {
      hazard: draft.hazard,
      lat: draft.pin[0],
      lng: draft.pin[1],
      place: draft.placeName,
      description: draft.description.trim(),
      phone: draft.phone,
    };
    setError("");

    // Offline: simpan di antrean, dikirim otomatis saat online.
    if (!online) return queue(report);

    setSending(true);
    try {
      const saved = await createReport(report, photo);
      setReportId(saved.id);
      onStored();
      setSent("terkirim");
    } catch (err) {
      // TypeError = koneksi putus saat mengirim -> antrean. Selain itu server menolak.
      if (err instanceof TypeError) queue(report);
      else setError((err as Error).message);
    } finally {
      setSending(false);
    }
  };

  const resetSent = () => {
    setSent(null);
    setError("");
    setReportId("");
  };

  return { error, setError, sent, sending, reportId, submit, resetSent };
}
