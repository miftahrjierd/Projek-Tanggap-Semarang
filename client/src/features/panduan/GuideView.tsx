import Icon from '@/components/icons/Icon'
import type { Guide } from './panduan.guides'

/** Isi satu panduan: langkah berurutan, larangan, dan kapan menelepon 112. */
export default function GuideView({ guide, headingLevel = 3 }: { guide: Guide; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const Sub = headingLevel === 2 ? 'h3' : 'h4'
  return (
    <div>
      <H className={headingLevel === 2 ? 'text-2xl' : 'text-xl'}>{guide.title}</H>
      <ol className="mt-3 flex flex-col gap-2.5">
        {guide.steps.map((step: string, i: number) => (
          <li key={step} className="grid grid-cols-[28px_minmax(0,1fr)] gap-2">
            <span className="grid size-7 place-items-center rounded-full border-[1.5px] border-primary font-bold text-primary tabular-nums">
              {i + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
      <Sub className="mt-5 font-body text-base font-bold">Jangan</Sub>
      <ul className="mt-1.5 flex flex-col gap-1.5">
        {guide.avoid.map((a: string) => (
          <li key={a} className="flex gap-2">
            <Icon name="close" size={20} className="mt-0.5 shrink-0 text-ink-2" />
            {a}
          </li>
        ))}
      </ul>
      <div className="mt-5 rounded-input bg-awas-tint px-4 py-3">
        <Sub className="flex items-center gap-2 font-body text-base font-bold text-awas-text">
          <Icon name="awas" size={20} />
          Telepon 112 bila
        </Sub>
        <ul className="mt-1.5 flex list-disc flex-col gap-1 pl-9">
          {guide.call112.map((c: string) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
