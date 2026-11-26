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
      <div className="mx-auto max-w-[1160px] px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-10 lg:pb-16">
        <h1 className="text-2xl sm:text-[32px]">{title}</h1>
        {intro && <p className="mt-2 text-base text-ink-2 sm:text-lg">{intro}</p>}
        <div className="mt-6 sm:mt-8">{children}</div>
      </div>
    </main>
  );
}
