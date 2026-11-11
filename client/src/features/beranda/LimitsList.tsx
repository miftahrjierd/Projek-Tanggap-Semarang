import Icon from "@/components/icons/Icon";
import { LIMITS } from "./limitsItems";

export default function LimitsList() {
  return (
    <section aria-labelledby="batas-title" className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <h2 id="batas-title" className="text-[28px]">
          Cara kerja dan batasan
        </h2>
        <p className="mt-2 text-ink-2">Baca ini sebelum mengambil keputusan dari data di situs ini.</p>
      </div>
      <dl className="border-t border-line lg:col-span-8">
        {LIMITS.map((it) => (
          <div key={it.title} className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 border-b border-line py-4">
            <Icon name={it.icon} size={22} className="mt-0.5 text-ink-2" />
            <dt className="font-bold">{it.title}</dt>
            <dd className="col-start-2 mt-1 max-w-[68ch]">{it.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
