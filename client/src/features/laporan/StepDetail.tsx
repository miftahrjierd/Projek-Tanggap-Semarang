import { Input, Textarea } from "@/components/ui/Field";
import PhotoPicker from "./PhotoPicker";
import type { Draft } from "./laporan.types";

type Props = {
  draft: Draft;
  update: (d: Partial<Draft>) => void;
  photo: File | null;
  onPhoto: (f: File | null) => void;
  online: boolean;
  error: string;
};

export default function StepDetail({ draft, update, photo, onPhoto, online, error }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <Textarea
        label="Apa yang terjadi?"
        hint="Tulis yang kamu lihat: ketinggian air, jumlah orang terdampak, kondisi jalan."
        value={draft.description}
        onChange={(e) => update({ description: e.target.value })}
        error={error || undefined}
        required
      />
      <PhotoPicker photo={photo} onChange={onPhoto} online={online} />
      <Input
        label="Nomor HP (opsional)"
        hint="Hanya untuk konfirmasi moderator. Tidak ditampilkan ke publik."
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={draft.phone}
        onChange={(e) => update({ phone: e.target.value })}
        className="max-w-[320px]"
      />
    </div>
  );
}
