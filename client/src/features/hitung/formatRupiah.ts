export function rupiah(n: number) {
  if (n >= 1e9) return `Rp ${(n / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 1 })} miliar`;
  if (n >= 1e6) return `Rp ${(n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} juta`;
  return `Rp ${Math.round(n).toLocaleString("id-ID")}`;
}

export const range = (a: number, b: number) =>
  a === b ? rupiah(a) : `${rupiah(a)} – ${rupiah(b)}`;
