// Basis pengetahuan pertolongan pertama. Dipakai di dua tempat:
// 1. Server: sebagai konteks untuk AI (AI hanya boleh menjawab dari sini).
// 2. Browser: ditampilkan langsung, juga saat offline atau AI tidak aktif.
//
// Disusun dari panduan umum pertolongan pertama untuk orang awam (PMI, IFRC, BNPB).
// TODO: verifikasi — wajib ditinjau tenaga kesehatan sebelum dipakai publik.

export const GUIDES_SOURCE =
  'Disusun dari panduan umum pertolongan pertama untuk orang awam (PMI, IFRC, BNPB). Belum ditinjau tenaga kesehatan.'

export const GUIDES = [
  {
    id: 'perdarahan',
    title: 'Luka berdarah',
    keywords: ['darah', 'berdarah', 'luka', 'sobek', 'robek', 'tertusuk', 'menancap', 'teriris', 'menyembur'],
    steps: [
      'Pakai sarung tangan atau plastik bila ada, untuk melindungi diri.',
      'Tekan langsung luka dengan kain bersih sekuat mungkin. Jangan dilepas untuk mengintip.',
      'Bila darah tembus, tambah kain di atasnya dan terus tekan.',
      'Bila darah menyembur di lengan atau kaki dan tidak berhenti dengan tekanan, ikat kuat dengan kain lebar 5–7 cm di atas luka, lalu catat jamnya.',
      'Baringkan korban dan jaga tetap hangat sambil menunggu bantuan.',
    ],
    avoid: ['Jangan mencabut benda yang menancap. Tekan di sekelilingnya.', 'Jangan menaburkan bubuk kopi atau bahan lain ke luka.'],
    call112: ['Darah menyembur atau tidak berhenti setelah 10 menit ditekan.', 'Korban pucat, lemas, atau bingung.'],
  },
  {
    id: 'tidak-sadar',
    title: 'Orang tidak sadar atau tidak bernapas',
    keywords: ['tidak sadar', 'pingsan', 'tidak bernapas', 'tidak napas', 'henti jantung', 'tidak bangun', 'tidak merespons', 'cpr', 'rjp', 'kolaps'],
    steps: [
      'Pastikan lokasi aman untukmu dan korban.',
      'Tepuk bahu dan panggil dengan keras. Bila tidak merespons, minta orang lain menelepon 112.',
      'Lihat dada selama 10 detik. Bila bernapas normal, miringkan korban ke posisi pemulihan.',
      'Bila tidak bernapas atau napasnya megap-megap, mulai tekan dada: di tengah dada, sedalam 5–6 cm, 100–120 kali per menit.',
      'Terus tekan tanpa henti sampai bantuan datang atau korban bernapas normal.',
    ],
    avoid: ['Jangan memberi minum pada orang yang tidak sadar.', 'Jangan meninggalkan korban sendirian.'],
    call112: ['Selalu. Orang tidak sadar perlu bantuan medis segera.'],
  },
  {
    id: 'patah-tulang',
    title: 'Dugaan patah tulang',
    keywords: ['patah', 'tulang', 'retak', 'bengkok', 'terkilir', 'tidak bisa digerakkan', 'jatuh', 'tertimpa'],
    steps: [
      'Minta korban tidak menggerakkan bagian yang sakit.',
      'Topang bagian itu dalam posisi apa adanya dengan kain, bantal, atau papan.',
      'Kompres dingin dengan es atau air dingin yang dibungkus kain, 10–20 menit.',
      'Bila ada luka terbuka, tutup dengan kain bersih tanpa menekan tulang.',
    ],
    avoid: [
      'Jangan mencoba meluruskan tulang.',
      'Jangan memindahkan korban yang mungkin cedera leher atau punggung, kecuali ada bahaya di lokasi.',
    ],
    call112: ['Tulang menembus kulit.', 'Dugaan cedera kepala, leher, punggung, atau panggul.', 'Kaki atau tangan dingin, pucat, atau mati rasa.'],
  },
  {
    id: 'luka-bakar',
    title: 'Luka bakar',
    keywords: ['luka bakar', 'terbakar', 'melepuh', 'lepuh', 'air panas', 'api', 'kebakaran', 'tersiram'],
    steps: [
      'Jauhkan korban dari sumber panas.',
      'Alirkan air bersih bersuhu biasa ke luka selama 20 menit.',
      'Lepas perhiasan dan pakaian di sekitar luka, kecuali yang menempel.',
      'Tutup longgar dengan plastik bersih atau kain bersih yang tidak berbulu.',
    ],
    avoid: ['Jangan memakai es, pasta gigi, mentega, atau kecap.', 'Jangan memecahkan lepuhan.'],
    call112: ['Luka lebih luas dari telapak tangan korban.', 'Luka di wajah, tangan, kelamin, atau sendi.', 'Korban sesak atau menghirup asap.'],
  },
  {
    id: 'tenggelam',
    title: 'Tenggelam atau hanyut',
    keywords: ['tenggelam', 'hanyut', 'terseret arus', 'kemasukan air', 'tercebur'],
    steps: [
      'Jangan masuk ke air bila tidak terlatih. Lempar benda yang mengapung atau ulurkan tongkat atau tali.',
      'Setelah korban di darat, periksa napasnya.',
      'Bila tidak bernapas, telepon 112 dan mulai tekan dada (lihat panduan orang tidak sadar).',
      'Bila bernapas, lepas pakaian basah, selimuti, dan miringkan ke posisi pemulihan.',
    ],
    avoid: ['Jangan menekan perut untuk mengeluarkan air.'],
    call112: ['Selalu, walau korban tampak pulih. Gangguan napas bisa muncul belakangan.'],
  },
  {
    id: 'listrik',
    title: 'Tersengat listrik',
    keywords: ['listrik', 'tersetrum', 'kesetrum', 'tersengat', 'kabel', 'korsleting'],
    steps: [
      'Jangan sentuh korban sebelum aliran listrik dimatikan dari meteran atau sakelar.',
      'Bila tidak bisa dimatikan, jauhkan kabel dengan benda kering yang tidak menghantar listrik, misalnya kayu kering.',
      'Setelah aman, periksa napas. Bila tidak bernapas, mulai tekan dada.',
      'Tutup luka bakar dengan kain bersih.',
    ],
    avoid: ['Jangan masuk ke genangan air yang mungkin teraliri listrik.'],
    call112: ['Selalu. Sengatan listrik bisa mengganggu irama jantung walau korban tampak baik.'],
  },
  {
    id: 'hipotermia',
    title: 'Kedinginan setelah terendam',
    keywords: ['dingin', 'kedinginan', 'menggigil', 'basah kuyup', 'hipotermia', 'terendam', 'bibir biru'],
    steps: [
      'Pindahkan korban ke tempat kering dan terlindung dari angin.',
      'Ganti pakaian basah dengan yang kering.',
      'Selimuti seluruh tubuh, termasuk kepala.',
      'Bila sadar dan bisa menelan, beri minuman hangat yang manis.',
    ],
    avoid: ['Jangan menggosok kulit korban.', 'Jangan memberi alkohol atau merendam dengan air panas.'],
    call112: ['Korban berhenti menggigil tetapi makin lemas atau bingung.', 'Korban tidak sadar.'],
  },
  {
    id: 'gempa',
    title: 'Saat dan setelah gempa',
    keywords: ['gempa', 'guncangan', 'goyang', 'runtuh', 'reruntuhan', 'tertimbun', 'terjebak', 'tsunami', 'retak'],
    steps: [
      'Saat guncangan: merunduk, lindungi kepala dan leher, berpegangan pada meja yang kokoh.',
      'Bila di luar: jauhi bangunan, tiang listrik, dan pohon.',
      'Setelah guncangan: keluar dengan hati-hati, pakai alas kaki, waspadai gempa susulan.',
      'Bila tercium bau gas, jangan menyalakan api atau sakelar. Buka pintu dan segera keluar.',
      'Bila di pantai dan gempa terasa kuat atau lama, langsung ke tempat tinggi tanpa menunggu peringatan.',
      'Bila terjebak: tutup mulut dengan kain, ketuk pipa atau dinding agar terdengar, hemat tenaga.',
    ],
    avoid: ['Jangan memakai lift.', 'Jangan berlari keluar saat masih berguncang.'],
    call112: ['Ada orang tertimbun atau terjebak.', 'Ada korban luka berat.'],
  },
  {
    id: 'banjir',
    title: 'Saat dan setelah banjir',
    keywords: ['banjir', 'air naik', 'air masuk', 'genangan', 'arus', 'luapan', 'leptospirosis'],
    steps: [
      'Matikan listrik dari meteran bila bisa dilakukan tanpa menyentuh air.',
      'Pindah ke lantai atas atau tempat yang lebih tinggi. Bawa obat, dokumen, dan senter.',
      'Jangan berjalan atau berkendara melewati air yang mengalir. Air setinggi mata kaki yang deras bisa menjatuhkan orang.',
      'Jauhi kabel listrik dan selokan terbuka.',
      'Setelah banjir, cuci luka dengan air bersih dan sabun, lalu tutup.',
    ],
    avoid: ['Jangan membiarkan anak bermain di air banjir.', 'Jangan memakai alat listrik yang terendam sebelum diperiksa.'],
    call112: ['Ada orang terjebak atau hanyut.', 'Demam, nyeri otot, atau mata merah beberapa hari setelah kontak dengan air banjir (periksa ke puskesmas).'],
  },
  {
    id: 'asap',
    title: 'Menghirup asap',
    keywords: ['asap', 'sesak', 'batuk', 'menghirup', 'kabut asap', 'abu vulkanik', 'hujan abu'],
    steps: [
      'Pindah ke udara segar. Bila di dalam ruangan berasap, merangkak di bawah asap menuju pintu keluar.',
      'Longgarkan pakaian dan dudukkan korban dengan posisi tegak.',
      'Pakai masker atau kain basah saat hujan abu atau kabut asap.',
    ],
    avoid: ['Jangan kembali masuk ke bangunan yang terbakar.'],
    call112: ['Sesak berat, bibir kebiruan, atau nyeri dada.', 'Korban bingung atau tidak sadar.'],
  },
]
