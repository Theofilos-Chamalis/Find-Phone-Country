import type {Strings} from './en';

const hi: Strings = {
  aboutApp: 'इस ऐप के बारे में',
  close: 'बंद करें',
  cancel: 'रद्द करें',
  phoneNumber: 'फ़ोन नंबर',
  clearNumber: 'नंबर मिटाएँ',
  countryButton: name => `देश: ${name}. बदलें`,
  notSet: 'सेट नहीं है',
  paste: 'पेस्ट करें',
  contacts: 'संपर्क',
  hint: 'किसका कॉल आया? देश, इलाका, ऑपरेटर और वहाँ का समय देखने के लिए नंबर लिखें या पेस्ट करें। यह बिना इंटरनेट के काम करता है।',

  recent: 'हाल के नंबर',
  clear: 'मिटाएँ',
  clearRecent: 'हाल के नंबर मिटाएँ',
  clearTitle: 'हाल के नंबर मिटाएँ?',
  clearBody: 'ये इस फ़ोन से हट जाएँगे। इन्हें वापस नहीं लाया जा सकता।',
  yesterday: 'कल',
  showsDetails: 'जानकारी फिर से दिखाता है',
  removeRecent: number => `${number} को सूची से हटाएँ`,

  nothingToPaste: 'पेस्ट करने के लिए कोई फ़ोन नंबर नहीं है',
  contactsFailed: 'आपके संपर्क नहीं खुल सके',
  noApp: 'इसे खोलने के लिए कोई ऐप नहीं है',

  partCountry: 'देश',
  partArea: 'इलाका',
  partCarrier: 'नेटवर्क',
  partLine: 'लाइन',

  incomplete: 'लिखते रहें। नंबर अभी पूरा नहीं है।',
  tooLong: 'इस नंबर में बहुत ज़्यादा अंक हैं।',
  invalid: 'ऐसा कोई असली नंबर नहीं होता। अंक जाँचें।',
  international: 'अंतरराष्ट्रीय',

  area: 'इलाका',
  type: 'प्रकार',
  carrier: 'ऑपरेटर',
  mayHaveSwitched: 'अब बदल चुका हो सकता है',
  localTime: 'वहाँ का समय',
  nightThere: 'वहाँ अभी रात है',
  dialledLocally: 'देश के अंदर से',

  typeMobile: 'मोबाइल',
  typeLandline: 'लैंडलाइन',
  typeLandlineOrMobile: 'लैंडलाइन या मोबाइल',
  typePremium: 'प्रीमियम दर',
  typeTollFree: 'टोल-फ़्री',
  typeSharedCost: 'साझा शुल्क',
  typeVoip: 'इंटरनेट फ़ोन',
  typePersonal: 'निजी नंबर',
  typePager: 'पेजर',
  typeCompany: 'कंपनी का नंबर',
  typeVoicemail: 'वॉइसमेल',

  call: 'कॉल करें',
  callHint: 'आपका फ़ोन ऐप खोलता है',
  message: 'संदेश',
  messageHint: 'आपका संदेश ऐप खोलता है',
  copy: 'कॉपी करें',
  copyHint: 'पूरा नंबर कॉपी करता है',
  copied: 'कॉपी हुआ',
  search: 'खोजें',
  searchHint: 'यह नंबर वेब पर खोजता है',

  yourCountry: 'आपका देश',
  searchCountries: 'देश खोजें',
  countryOrCode: 'देश या कोड',
  noCountry: query => `“${query}” से कोई देश मेल नहीं खाता।`,

  about: 'ऐप के बारे में',
  privateTitle: 'निजी और ऑफ़लाइन',
  privateBody:
    'हर खोज इसी फ़ोन पर होती है। ऐप के पास इंटरनेट की अनुमति नहीं है, इसलिए आपके नंबर कभी बाहर नहीं जाते।',
  dataTitle: 'Google का खुला डेटा',
  dataBody:
    'देश, इलाके, ऑपरेटर और समय क्षेत्र libphonenumber से आते हैं। यहाँ वह ऑपरेटर दिखता है जिसने नंबर पहली बार दिया था; ऑपरेटर बदलने पर भी नंबर वही रह सकता है।',
  selectTitle: 'दूसरे ऐप से भी काम करता है',
  selectBody: 'किसी भी ऐप में नंबर चुनें और मेन्यू से “नंबर का देश खोजें” चुनें।',
  sourceCode: 'सोर्स कोड देखें',
  writeDeveloper: 'डेवलपर को लिखें',
  version: version => `वर्शन ${version}`,
  madeBy: name => `निर्माता: ${name}`,
};

export default hi;
