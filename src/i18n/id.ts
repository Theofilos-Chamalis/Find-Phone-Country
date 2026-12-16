import type {Strings} from './en';

const id: Strings = {
  aboutApp: 'Tentang aplikasi ini',
  toDark: 'Beralih ke mode gelap',
  toLight: 'Beralih ke mode terang',
  close: 'Tutup',
  cancel: 'Batal',
  phoneNumber: 'Nomor telepon',
  clearNumber: 'Hapus nomor',
  countryButton: name => `Negara: ${name}. Ubah`,
  notSet: 'belum diatur',
  paste: 'Tempel',
  contacts: 'Kontak',
  hint: 'Siapa yang menelepon? Ketik atau tempel nomornya untuk melihat negara, wilayah, operator, dan waktu setempat. Bisa dipakai offline.',

  recent: 'Terbaru',
  clear: 'Hapus',
  clearRecent: 'Hapus nomor terbaru',
  clearTitle: 'Hapus nomor terbaru?',
  clearBody:
    'Semua nomor ini akan dihapus dari ponsel ini dan tidak bisa dikembalikan.',
  yesterday: 'Kemarin',
  showsDetails: 'Menampilkan detailnya lagi',
  removeRecent: number => `Hapus ${number} dari daftar terbaru`,

  nothingToPaste: 'Tidak ada nomor telepon untuk ditempel',
  contactsFailed: 'Tidak dapat membuka kontak',
  noApp: 'Tidak ada aplikasi yang bisa membuka ini',

  partCountry: 'negara',
  partArea: 'wilayah',
  partCarrier: 'jaringan',
  partLine: 'pelanggan',

  incomplete: 'Lanjutkan mengetik. Nomor ini belum lengkap.',
  tooLong: 'Nomor ini terlalu panjang.',
  invalid: 'Tidak ada nomor asli seperti ini. Periksa angkanya.',
  international: 'Internasional',

  area: 'Wilayah',
  type: 'Jenis',
  carrier: 'Operator',
  mayHaveSwitched: 'Mungkin sudah berganti',
  localTime: 'Waktu setempat',
  nightThere: 'Di sana sedang malam',
  dialledLocally: 'Dari dalam negeri',

  typeMobile: 'Seluler',
  typeLandline: 'Telepon rumah',
  typeLandlineOrMobile: 'Telepon rumah atau seluler',
  typePremium: 'Tarif premium',
  typeTollFree: 'Bebas pulsa',
  typeSharedCost: 'Biaya bersama',
  typeVoip: 'VoIP atau aplikasi telepon',
  typeVirtual: 'Nomor virtual atau sementara',
  typePromotional: 'Panggilan promosi',
  typeOfficial: 'Layanan bank atau pemerintah',
  voipNote: 'Berjalan lewat internet',
  virtualNote: 'Dari perusahaan yang menyewakan nomor',
  typePersonal: 'Nomor pribadi',
  typePager: 'Pager',
  typeCompany: 'Nomor perusahaan',
  typeVoicemail: 'Pesan suara',

  call: 'Telepon',
  callHint: 'Membuka aplikasi telepon',
  message: 'Pesan',
  messageHint: 'Membuka aplikasi pesan',
  copy: 'Salin',
  copyHint: 'Menyalin nomor lengkap',
  copied: 'Disalin',
  search: 'Cari',
  searchHint: 'Mencari nomor ini di web',

  yourCountry: 'Negara Anda',
  searchCountries: 'Cari negara',
  countryOrCode: 'Negara atau kode',
  noCountry: query => `Tidak ada negara yang cocok dengan “${query}”.`,

  about: 'Tentang',
  privateTitle: 'Privat dan offline',
  privateBody:
    'Semua pencarian dilakukan di ponsel ini. Aplikasi tidak memiliki izin internet, jadi nomor Anda tidak pernah keluar dari ponsel.',
  dataTitle: 'Data terbuka',
  dataBody:
    'Data negara, wilayah, operator, dan zona waktu berasal dari libphonenumber milik Google, sedangkan nomor virtual dan VoIP dari daftar publik regulator telekomunikasi. Operator yang ditampilkan adalah yang pertama memberikan nomor itu; nomor bisa tetap dipakai saat berganti operator.',
  selectTitle: 'Bisa dari aplikasi lain',
  selectBody:
    'Pilih nomor di aplikasi lain, lalu ketuk “Cari negara nomor ini” di menu.',
  sourceCode: 'Lihat kode sumber',
  privacyPolicy: 'Kebijakan privasi',
  writeDeveloper: 'Hubungi pengembang',
  version: version => `Versi ${version}`,
  madeBy: name => `Dibuat oleh ${name}`,

  callCard: 'Saat telepon berdering',
  on: 'Aktif',
  off: 'Nonaktif',
  callCardTitle: 'Lihat siapa yang menelepon sebelum menjawab',
  callCardTip:
    'Negara, wilayah, dan peringatan untuk nomor mencurigakan saat telepon berdering.',
  turnOn: 'Aktifkan',
  hideTip: 'Sembunyikan tips ini',
  cardShowsBody:
    'Negara, wilayah, dan waktu setempat muncul di layar panggilan, bahkan saat ponsel terkunci.',
  cardContactsBody:
    'Kartu muncul untuk nomor yang belum Anda simpan. Setelah aktif, Anda juga bisa menyertakan kontak tersimpan.',
  cardWarnsBody:
    'Memperingatkan nomor palsu, mahal, dan penjualan. Tidak semua penipuan terdeteksi, jadi tetap waspada.',
  cardPrivateBody:
    'Bekerja offline. Aplikasi tidak pernah menjawab, memblokir, atau merekam panggilan Anda.',
  oneCallerApp:
    'Android hanya mengizinkan satu aplikasi ID penelepon. Ini menggantikan aplikasi seperti Truecaller dan dapat mematikan filter spam bawaan ponsel.',
  callCardReady: 'Sudah aktif',
  callCardReadyBody:
    'Kartu muncul saat telepon berdering. Seret untuk memindahkan, atau geser ke samping untuk menutup.',
  contactCalls: 'Tampilkan juga untuk kontak tersimpan',
  contactCallsOff:
    'Sekarang kartu hanya muncul untuk nomor yang belum Anda simpan. Android akan meminta akses ke kontak. Aplikasi tidak pernah membacanya.',
  contactCallsBlocked:
    'Android tidak lagi bertanya. Ketuk untuk membuka setelan, lalu izinkan Kontak di bagian Izin.',
  contactCallsOn:
    'Android kini memberi tahu aplikasi saat kontak menelepon. Aplikasi tidak pernah membaca kontak Anda. Untuk menonaktifkan, ketuk lalu hapus izin Kontak.',
  showExample: 'Lihat contoh',
  turnOff: 'Nonaktifkan di setelan ponsel',
  callCardBlocked: 'Satu langkah lagi',
  callCardBlockedBody:
    'Izinkan aplikasi tampil di atas aplikasi lain agar kartu muncul di layar panggilan.',
  allow: 'Izinkan',
  stillOff: 'Masih nonaktif. Pilih Find Phone Country untuk mengaktifkannya.',
  shortNumber: 'Nomor pendek',
  fakeTitle: 'Kemungkinan nomor palsu',
  fakeBody:
    'Tidak ada nomor asli seperti ini. Jangan bagikan kode atau kata sandi.',
  unverifiedTitle: 'Penelepon belum terkonfirmasi',
  unverifiedBody:
    'Jaringan tidak bisa memastikan nomor ini. Mungkin dipalsukan.',
  expensiveTitle: 'Mahal jika ditelepon balik',
  expensiveBody: 'Biayanya bisa jauh lebih besar dari panggilan biasa.',
  salesTitle: 'Kemungkinan panggilan penjualan',
  salesBody: 'Awalan ini untuk penjualan dan panggilan otomatis.',
};

export default id;
