import { Link } from "react-router-dom";

const PAGES: { to: string; label: string }[] = [
  { to: "/pantau", label: "Pantau" },
  { to: "/lapor", label: "Lapor" },
  { to: "/hitung", label: "Hitung" },
  { to: "/panduan", label: "Panduan pertolongan pertama" },
];

const ext = "inline-flex min-h-11 items-center text-primary underline underline-offset-4";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="text-xl">Sumber dan atribusi</h2>
          <ul className="mt-2 flex flex-col">
            <li>
              Data gempa:{" "}
              <a className={ext} href="https://data.bmkg.go.id" target="_blank" rel="noopener">
                BMKG
              </a>
            </li>
            <li>
              Peta:{" "}
              <a className={ext} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">
                © OpenStreetMap contributors
              </a>
            </li>
            <li className="text-ink-2">Font: Bricolage Grotesque dan Atkinson Hyperlegible (SIL OFL). Ikon: Lucide (ISC).</li>
            <li className="text-ink-2">Kejadian selain gempa dan laporan warga: data contoh.</li>
          </ul>
        </div>
        <nav aria-label="Halaman" className="lg:col-span-3">
          <h2 className="text-xl">Halaman</h2>
          <ul className="mt-2">
            {PAGES.map((p) => (
              <li key={p.to}>
                <Link
                  to={p.to}
                  className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-4">
          <h2 className="text-xl">Informasi resmi</h2>
          <ul className="mt-2">
            <li>
              <a className={ext} href="https://www.bmkg.go.id" target="_blank" rel="noopener">
                BMKG: gempa, cuaca, tsunami
              </a>
            </li>
            <li>
              <a className={ext} href="https://bnpb.go.id" target="_blank" rel="noopener">
                BNPB: penanggulangan bencana
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <img
              src="/logos/kotasemarang.png"
              alt="Logo Kota Semarang"
              className="h-11 w-auto object-contain"
            />
            <img
              src="/logos/bpbd_semarang.png"
              alt="Logo BPBD Kota Semarang"
              className="size-11 object-contain"
            />
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 border-t border-line px-4 py-4 text-ink-2 sm:px-6 lg:px-8">
        <p>Tanggap Semarang adalah projek tugas kuliah, bukan kanal resmi pemerintah.</p>
        <Link to="/admin/masuk" className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline">
          Masuk moderator
        </Link>
      </div>
    </footer>
  );
}
