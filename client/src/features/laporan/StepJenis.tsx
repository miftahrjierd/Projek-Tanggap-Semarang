import Icon from "@/components/icons/Icon";
import { HAZARDS } from "@/lib/constants";
import type { Hazard } from "@/lib/types";

export default function StepJenis({
  value,
  onChange,
}: {
  value: Hazard | null;
  onChange: (h: Hazard) => void;
}) {
  return (
    <fieldset>
      <legend className="sr-only">Pilih jenis kejadian</legend>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {HAZARDS.map((h) => {
          const checked = value === h.id;
          return (
            <label
              key={h.id}
              className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-input border px-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                checked ? "border-primary bg-primary-tint" : "border-line-strong hover:bg-bg"
              }`}
            >
              <input
                type="radio"
                name="hazard"
                checked={checked}
                onChange={() => onChange(h.id)}
                className="size-5 accent-primary"
              />
              <Icon name={h.icon} size={22} className={checked ? "text-primary" : "text-ink-2"} />
              <span className="font-bold">{h.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
