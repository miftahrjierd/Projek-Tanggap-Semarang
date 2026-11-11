// Saran pertanyaan lanjutan (tombol cepat di bawah jawaban). Disusun dari aturan, bukan AI,
// supaya selalu tersedia dan tidak menambah waktu tunggu.
const GENERIC = ['Apa yang tidak boleh dilakukan?', 'Kapan harus telepon 112?']

export function buildSuggestions(guides, urgent) {
  if (urgent) return ['Apa yang harus kulakukan sambil menunggu ambulans?', 'Apa yang tidak boleh dilakukan?']
  if (guides.length === 0) return ['Luka berdarah', 'Banjir rob', 'Saat gempa', 'Kondisi Semarang sekarang']
  return GENERIC
}
