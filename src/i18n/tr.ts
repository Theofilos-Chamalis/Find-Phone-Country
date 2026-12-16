import type {Strings} from './en';

const tr: Strings = {
  aboutApp: 'Bu uygulama hakkında',
  toDark: 'Koyu moda geç',
  toLight: 'Açık moda geç',
  close: 'Kapat',
  cancel: 'Vazgeç',
  phoneNumber: 'Telefon numarası',
  clearNumber: 'Numarayı sil',
  countryButton: name => `Ülke: ${name}. Değiştir`,
  notSet: 'seçilmedi',
  paste: 'Yapıştır',
  contacts: 'Kişiler',
  hint: 'Kim aradı? Ülkesini, bölgesini, operatörünü ve yerel saatini görmek için numarayı yazın veya yapıştırın. İnternet olmadan çalışır.',

  recent: 'Son numaralar',
  clear: 'Temizle',
  clearRecent: 'Son numaraları temizle',
  clearTitle: 'Son numaralar temizlensin mi?',
  clearBody: 'Bu telefondan silinecekler. Bu işlem geri alınamaz.',
  yesterday: 'Dün',
  showsDetails: 'Ayrıntıları yeniden gösterir',
  removeRecent: number => `${number} numarasını listeden kaldır`,

  nothingToPaste: 'Yapıştırılacak telefon numarası yok',
  contactsFailed: 'Kişileriniz açılamadı',
  noApp: 'Bunu açabilecek bir uygulama yok',

  partCountry: 'ülke',
  partArea: 'bölge',
  partCarrier: 'şebeke',
  partLine: 'hat',

  incomplete: 'Yazmaya devam edin. Numara henüz tamamlanmadı.',
  tooLong: 'Bu numarada çok fazla rakam var.',
  invalid: 'Böyle bir numara olamaz. Rakamları kontrol edin.',
  international: 'Uluslararası',

  area: 'Bölge',
  type: 'Tür',
  carrier: 'Operatör',
  mayHaveSwitched: 'O zamandan beri değişmiş olabilir',
  localTime: 'Yerel saat',
  nightThere: 'Orada şu an gece',
  dialledLocally: 'Ülke içinden',

  typeMobile: 'Cep telefonu',
  typeLandline: 'Sabit hat',
  typeLandlineOrMobile: 'Sabit hat veya cep',
  typePremium: 'Özel ücretli',
  typeTollFree: 'Ücretsiz hat',
  typeSharedCost: 'Paylaşımlı ücret',
  typeVoip: 'VoIP veya arama uygulaması',
  typeVirtual: 'Sanal veya geçici numara',
  typePromotional: 'Tanıtım aramaları',
  typeOfficial: 'Banka veya kamu hizmeti',
  voipNote: 'İnternet üzerinden çalışır',
  virtualNote: 'Numara kiralayan bir şirketten',
  typePersonal: 'Kişisel numara',
  typePager: 'Çağrı cihazı',
  typeCompany: 'Şirket numarası',
  typeVoicemail: 'Sesli mesaj',

  call: 'Ara',
  callHint: 'Telefon uygulamanızı açar',
  message: 'Mesaj',
  messageHint: 'Mesajlar uygulamanızı açar',
  copy: 'Kopyala',
  copyHint: 'Numaranın tamamını kopyalar',
  copied: 'Kopyalandı',
  search: 'Web’de ara',
  searchHint: 'Bu numarayı web’de arar',

  yourCountry: 'Ülkeniz',
  searchCountries: 'Ülke ara',
  countryOrCode: 'Ülke veya kod',
  noCountry: query => `“${query}” ile eşleşen ülke yok.`,

  about: 'Hakkında',
  privateTitle: 'Gizli ve çevrimdışı',
  privateBody:
    'Her sorgu bu telefonda yapılır. Uygulamanın internet izni yoktur; numaralarınız telefonunuzdan asla çıkmaz.',
  dataTitle: 'Açık veriler',
  dataBody:
    'Ülke, bölge, operatör ve saat dilimi bilgileri Google’ın libphonenumber verilerinden, sanal ve VoIP numaralar ise kamuya açık telekom kayıtlarından gelir. Gösterilen operatör, numarayı ilk veren operatördür; operatör değiştirirken numara korunabilir.',
  selectTitle: 'Diğer uygulamalardan çalışır',
  selectBody:
    'Başka bir uygulamada bir numara seçin ve menüden “Numaranın ülkesini bul” seçeneğine dokunun.',
  sourceCode: 'Kaynak kodu görüntüle',
  privacyPolicy: 'Gizlilik politikası',
  writeDeveloper: 'Geliştiriciye yaz',
  version: version => `Sürüm ${version}`,
  madeBy: name => `Geliştiren: ${name}`,

  callCard: 'Telefon çalarken',
  on: 'Açık',
  off: 'Kapalı',
  callCardTitle: 'Açmadan önce kimin aradığını görün',
  callCardTip: 'Telefon çalarken ülke, bölge ve şüpheli numara uyarısı.',
  turnOn: 'Aç',
  hideTip: 'Bu ipucunu gizle',
  cardShowsBody:
    'Ülke, bölge ve yerel saat, telefon kilitliyken bile arama ekranında görünür.',
  cardContactsBody:
    'Kart, kaydetmediğiniz numaralar için görünür. Açtıktan sonra kayıtlı kişilerinizi de ekleyebilirsiniz.',
  cardWarnsBody:
    'Sahte, pahalı ve satış amaçlı numaralara karşı uyarır. Her dolandırıcılığı yakalayamaz, dikkatli olun.',
  cardPrivateBody:
    'İnternet olmadan çalışır. Uygulama aramalarınızı asla yanıtlamaz, engellemez veya kaydetmez.',
  oneCallerApp:
    'Android aynı anda tek bir arayan kimliği uygulamasına izin verir. Bu, Truecaller gibi uygulamaların yerini alır ve telefonun kendi spam filtresini kapatabilir.',
  callCardReady: 'Açık',
  callCardReadyBody:
    'Kart, telefon çalarken görünür. Taşımak için sürükleyin, kapatmak için yana kaydırın.',
  contactCalls: 'Kayıtlı kişiler için de göster',
  contactCallsOff:
    'Şu an yalnızca kaydetmediğiniz numaralar için görünüyor. Android, kişilere erişim izni isteyecek. Uygulama kişilerinizi asla okumaz.',
  contactCallsBlocked:
    'Android artık sormuyor. Ayarları açmak için dokunun, ardından İzinler bölümünde Kişiler’e izin verin.',
  contactCallsOn:
    'Android artık kişileriniz aradığında da uygulamaya haber veriyor. Uygulama kişilerinizi asla okumaz. Kapatmak için dokunun ve Kişiler iznini kaldırın.',
  showExample: 'Örnek göster',
  turnOff: 'Telefon ayarlarından kapat',
  callCardBlocked: 'Bir adım daha',
  callCardBlockedBody:
    'Kartın arama ekranında görünmesi için uygulamanın diğer uygulamaların üzerinde gösterilmesine izin verin.',
  allow: 'İzin ver',
  stillOff: 'Hâlâ kapalı. Açmak için Find Phone Country’yi seçin.',
  shortNumber: 'Kısa numara',
  fakeTitle: 'Muhtemelen sahte numara',
  fakeBody: 'Gerçek numaralar böyle olmaz. Kod veya şifre paylaşmayın.',
  unverifiedTitle: 'Arayan doğrulanamadı',
  unverifiedBody: 'Şebeke bu numarayı doğrulayamadı. Sahte olabilir.',
  expensiveTitle: 'Geri aramak pahalı',
  expensiveBody: 'Normal bir aramadan çok daha pahalı olabilir.',
  salesTitle: 'Muhtemelen satış araması',
  salesBody: 'Bu ön ek satış ve otomatik aramalar içindir.',
};

export default tr;
