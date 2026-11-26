import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { inSemarang } from "@shared/semarang.js";
import Button from "@/components/ui/Button";
import LaporShell from "./LaporShell";
import Stepper, { STEPS } from "./Stepper";
import StepJenis from "./StepJenis";
import StepLokasi from "./StepLokasi";
import StepDetail from "./StepDetail";
import SummaryPanel from "./SummaryPanel";
import ReportTracker from "./ReportTracker";
import SuccessView from "./SuccessView";
import useOnline from "./useOnline";
import useReportDraft from "./useReportDraft";
import useSubmitReport from "./useSubmitReport";
import { flushReportQueue } from "./offlineQueue";

export default function LaporPage() {
  const navigate = useNavigate();
  const online = useOnline();
  const { draft, update, savedAt, clear, forget } = useReportDraft();
  const [step, setStep] = useState(0);
  const [photo, setPhoto] = useState<File | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const { error, setError, sent, sending, reportId, submit, resetSent } = useSubmitReport({
    draft,
    photo,
    online,
    onStored: forget,
  });

  // Kirim antrean tertunda saat halaman dibuka dan setiap kali koneksi kembali.
  useEffect(() => {
    if (online) void flushReportQueue();
  }, [online]);

  // Pindahkan fokus ke judul langkah agar pembaca layar tahu langkah berganti.
  useEffect(() => {
    headingRef.current?.focus();
  }, [step, sent]);

  const next = () => {
    if (step === 0 && !draft.hazard) return setError("Pilih salah satu jenis kejadian.");
    if (step === 1 && !draft.pin)
      return setError("Tandai lokasi kejadian di peta, atau cari nama tempatnya.");
    if (step === 1 && draft.pin && !inSemarang(draft.pin[0], draft.pin[1]))
      return setError("Lokasi harus berada di Kota Semarang.");
    setError("");
    setStep((s) => s + 1);
  };

  const back = () => {
    setError("");
    setStep((s) => s - 1);
  };

  const reset = () => {
    clear();
    setPhoto(null);
    setStep(0);
    resetSent();
  };

  if (sent) {
    return (
      <LaporShell title="Kirim laporan kejadian">
        <SuccessView
          sent={sent}
          reportId={reportId}
          hadPhoto={!!photo}
          headingRef={headingRef}
          onMap={() => navigate("/pantau")}
          onAnother={reset}
        />
      </LaporShell>
    );
  }

  return (
    <LaporShell
      title="Kirim laporan kejadian"
      intro="Laporan dicek moderator sebelum tampil di peta. Butuh pertolongan sekarang? Hubungi 112."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
        <form onSubmit={submit} noValidate>
          <Stepper step={step} headingRef={headingRef} />

          <div className="mt-6">
            {step === 0 && <StepJenis value={draft.hazard} onChange={(hazard) => update({ hazard })} />}
            {step === 1 && <StepLokasi draft={draft} update={update} />}
            {step === 2 && (
              <StepDetail
                draft={draft}
                update={update}
                photo={photo}
                onPhoto={setPhoto}
                online={online}
                error={error}
              />
            )}
            {error && step < 2 && (
              <p role="alert" className="mt-3 text-awas-text">
                {error}
              </p>
            )}
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-line pt-5">
            {step > 0 && (
              <Button variant="secondary" icon="back" onClick={back}>
                Kembali
              </Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button onClick={next} className="ml-auto">
                {step === 0 ? "Lanjut ke lokasi" : "Lanjut ke deskripsi"}
              </Button>
            ) : (
              <Button type="submit" size="lg" className="ml-auto" disabled={sending}>
                {sending ? "Mengirim laporan…" : online ? "Kirim laporan" : "Simpan laporan"}
              </Button>
            )}
          </div>
        </form>

        <div className="flex flex-col gap-6">
          <SummaryPanel draft={draft} savedAt={savedAt} online={online} onEdit={setStep} />
          <ReportTracker />
        </div>
      </div>
    </LaporShell>
  );
}
