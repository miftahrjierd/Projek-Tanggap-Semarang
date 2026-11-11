import { DAMAGE } from "./lossData";

export default function DamageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="font-bold">Tingkat kerusakan</legend>
      <div className="mt-1.5 flex flex-col rounded-input border border-line-strong">
        {DAMAGE.map((x) => (
          <label
            key={x.value}
            className={`flex cursor-pointer items-start gap-3 border-b border-line px-4 py-3 last:border-b-0 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary ${
              value === x.value ? "bg-primary-tint" : "hover:bg-bg"
            }`}
          >
            <input
              type="radio"
              name="damage"
              checked={value === x.value}
              onChange={() => onChange(x.value)}
              className="mt-1 size-5 accent-primary"
            />
            <span>
              <span className="block font-bold">{x.label}</span>
              <span className="text-ink-2">{x.desc}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
