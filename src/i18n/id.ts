import type {Strings} from './en';

const id: Strings = {
  aboutApp: 'Tentang aplikasi ini',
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
  typeVoip: 'Telepon internet',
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
  dataTitle: 'Data terbuka dari Google',
  dataBody:
    'Data negara, wilayah, operator, dan zona waktu berasal dari libphonenumber. Operator yang ditampilkan adalah yang pertama memberikan nomor itu; nomor bisa tetap dipakai saat berganti operator.',
  selectTitle: 'Bisa dari aplikasi lain',
  selectBody:
    'Pilih nomor di aplikasi lain, lalu ketuk “Cari negara nomor ini” di menu.',
  sourceCode: 'Lihat kode sumber',
  writeDeveloper: 'Hubungi pengembang',
  version: version => `Versi ${version}`,
  madeBy: name => `Dibuat oleh ${name}`,
};

export default id;
