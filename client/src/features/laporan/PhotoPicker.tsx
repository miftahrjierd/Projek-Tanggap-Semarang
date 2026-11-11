import { useEffect, useState } from "react";
import Icon from "@/components/icons/Icon";
import Button from "@/components/ui/Button";

const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 5 * 1024 * 1024;

type Props = {
  photo: File | null;
  onChange: (f: File | null) => void;
  online: boolean;
};

export default function PhotoPicker({ photo, onChange, online }: Props) {
  const [problem, setProblem] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!photo) return setPreview(null);
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const pick = (f?: File) => {
    if (!f) return;
    if (!TYPES.includes(f.type)) return setProblem("Foto harus berformat JPG, PNG, atau WebP.");
    if (f.size > MAX_BYTES) return setProblem("Ukuran foto maksimal 5 MB.");
    setProblem("");
    onChange(f);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-bold" id="foto-label">
        Foto <span className="font-normal text-ink-2">(opsional)</span>
      </span>
      {photo && preview ? (
        <div className="flex items-center gap-4">
          <img
            src={preview}
            alt="Pratinjau foto yang akan dikirim"
            className="size-24 rounded-input border border-line object-cover"
          />
          <Button variant="quiet" onClick={() => onChange(null)}>
            Hapus foto
          </Button>
        </div>
      ) : (
        <label className="inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-input border border-line-strong px-4 font-bold text-primary hover:bg-primary-tint has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary">
          <Icon name="camera" size={20} />
          Tambah foto
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            aria-labelledby="foto-label"
            onChange={(e) => {
              pick(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </label>
      )}
      {problem && (
        <p role="alert" className="text-awas-text">
          {problem}
        </p>
      )}
      <p className={online ? "text-ink-2" : "text-waspada-text"}>
        {online
          ? "Foto ikut terkirim bersama laporan (JPG, PNG, atau WebP, maks. 5 MB)."
          : "Kamu sedang offline: laporan disimpan tanpa foto. Foto tidak ikut terkirim."}
      </p>
    </div>
  );
}
