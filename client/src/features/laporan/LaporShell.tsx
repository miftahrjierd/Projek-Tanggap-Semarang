import type { ReactNode } from "react";

/** Tata letak halaman: judul + isi, lebar terbatas (sama dengan PageShell lama). */
export default function LaporShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto max-w-[1160px] px-8 pt-10 pb-16">
        <h1 className="text-[32px]">{title}</h1>
        {intro && <p className="mt-2 text-lg text-ink-2">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </main>
  );
}
