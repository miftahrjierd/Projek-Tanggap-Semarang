import { useState } from "react";
import { SEMARANG_PLACES } from "@shared/semarang.js";
import Icon from "@/components/icons/Icon";
import { Input } from "@/components/ui/Field";

type Place = { name: string; lat: number; lng: number };

/** Cari kelurahan di Kota Semarang dan pilih dari daftar. */
export default function PlaceSearch({ onPick }: { onPick: (p: Place) => void }) {
  const [query, setQuery] = useState("");

  const matches: Place[] =
    query.length >= 2
      ? (SEMARANG_PLACES as Place[]).filter((p) =>
          p.name.toLowerCase().includes(query.toLowerCase()),
        )
      : [];

  return (
    <div className="relative">
      <Input
        label="Cari kelurahan atau desa"
        placeholder="Contoh: Tambak Lorok"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
      />
      {matches.length > 0 && (
        <ul className="mt-1 rounded-input border border-line bg-surface">
          {matches.map((m) => (
            <li key={m.name} className="border-b border-line last:border-b-0">
              <button
                type="button"
                className="flex min-h-11 w-full items-center gap-2 px-3 text-left hover:bg-bg"
                onClick={() => {
                  onPick(m);
                  setQuery("");
                }}
              >
                <Icon name="pin" size={18} className="text-ink-2" />
                {m.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
