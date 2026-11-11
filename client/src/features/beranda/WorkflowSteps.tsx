import { Link } from "react-router-dom";

const STEPS: { name: string; text: string; link: string; to: string }[] = [
  { name: "Pantau", text: "Lihat kejadian terbaru dan status bahayanya di peta.", link: "Buka peta", to: "/pantau" },
  {
    name: "Lapor",
    text: "Kirim laporan kejadian di sekitarmu dalam tiga langkah. Draft tersimpan jika sinyal putus.",
    link: "Kirim laporan",
    to: "/lapor",
  },
  { name: "Taksir dampak", text: "Hitung perkiraan kasar kerugian rumah setelah bencana.", link: "Hitung kerugian", to: "/hitung" },
];

/** Alur berurutan: garis vertikal di HP, garis horizontal di desktop. Bukan kartu. */
export default function WorkflowSteps() {
  return (
    <section aria-labelledby="alur-title">
      <h2 id="alur-title" className="text-[28px]">
        Yang bisa kamu lakukan di sini
      </h2>
      <ol className="relative mt-6 grid gap-0 lg:grid-cols-3 lg:gap-8">
        <span className="absolute top-4 left-4 hidden h-px w-2/3 bg-line-strong lg:block" aria-hidden />
        {STEPS.map((s, i) => (
          <li key={s.name} className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 pb-6 last:pb-0 lg:block lg:pb-0">
            {i < STEPS.length - 1 && (
              <span className="absolute top-8 bottom-0 left-4 w-px bg-line-strong lg:hidden" aria-hidden />
            )}
            <span className="relative grid size-8 place-items-center rounded-full border-[1.5px] border-primary bg-bg font-bold text-primary tabular-nums">
              {i + 1}
            </span>
            <div className="lg:mt-4">
              <h3 className="text-xl leading-8 lg:leading-tight">{s.name}</h3>
              <p className="mt-1">{s.text}</p>
              <Link
                to={s.to}
                className="mt-1 inline-flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline"
              >
                {s.link}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
