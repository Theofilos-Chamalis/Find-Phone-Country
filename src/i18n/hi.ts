import type {Strings} from './en';

const hi: Strings = {
  aboutApp: 'इस ऐप के बारे में',
  toDark: 'डार्क मोड पर जाएँ',
  toLight: 'लाइट मोड पर जाएँ',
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
  typeVoip: 'VoIP या कॉलिंग ऐप',
  typeVirtual: 'वर्चुअल या अस्थायी नंबर',
  typePromotional: 'प्रचार कॉल',
  typeOfficial: 'बैंक या सरकारी सेवा',
  voipNote: 'इंटरनेट से चलता है',
  virtualNote: 'नंबर किराए पर देने वाली कंपनी से',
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
  dataTitle: 'खुला डेटा',
  dataBody:
    'देश, इलाके, ऑपरेटर और समय क्षेत्र Google के libphonenumber से आते हैं, और वर्चुअल व VoIP नंबर दूरसंचार के सार्वजनिक रजिस्टरों से। यहाँ वह ऑपरेटर दिखता है जिसने नंबर पहली बार दिया था; ऑपरेटर बदलने पर भी नंबर वही रह सकता है।',
  selectTitle: 'दूसरे ऐप से भी काम करता है',
  selectBody: 'किसी भी ऐप में नंबर चुनें और मेन्यू से “नंबर का देश खोजें” चुनें।',
  sourceCode: 'सोर्स कोड देखें',
  privacyPolicy: 'निजता नीति',
  writeDeveloper: 'डेवलपर को लिखें',
  version: version => `वर्शन ${version}`,
  madeBy: name => `निर्माता: ${name}`,

  callCard: 'फ़ोन बजते समय',
  on: 'चालू',
  off: 'बंद',
  callCardTitle: 'उठाने से पहले जानें, कौन कॉल कर रहा है',
  callCardTip: 'फ़ोन बजते समय देश, इलाक़ा और संदिग्ध नंबर की चेतावनी देखें।',
  turnOn: 'चालू करें',
  hideTip: 'यह सुझाव छिपाएँ',
  cardShowsBody:
    'देश, इलाक़ा और वहाँ का समय कॉल स्क्रीन पर दिखता है, फ़ोन लॉक होने पर भी।',
  cardContactsBody:
    'कार्ड उन नंबरों के लिए दिखता है जो आपने सेव नहीं किए हैं। चालू करने के बाद आप सेव किए गए संपर्क भी जोड़ सकते हैं।',
  cardWarnsBody:
    'नकली, महंगे और बिक्री वाले नंबरों की चेतावनी देता है। हर धोखाधड़ी पकड़ना संभव नहीं, इसलिए सावधान रहें।',
  cardPrivateBody:
    'बिना इंटरनेट के काम करता है। ऐप आपकी कॉल न उठाता है, न रोकता है, न रिकॉर्ड करता है।',
  oneCallerApp:
    'Android एक समय में एक ही कॉलर आईडी ऐप की अनुमति देता है। यह Truecaller जैसे ऐप की जगह लेगा और आपके फ़ोन का अपना स्पैम फ़िल्टर बंद हो सकता है।',
  callCardReady: 'चालू है',
  callCardReadyBody:
    'फ़ोन बजते समय कार्ड दिखता है। हटाने के लिए किनारे स्वाइप करें, जगह बदलने के लिए खींचें।',
  contactCalls: 'सेव किए गए संपर्कों के लिए भी दिखाएँ',
  contactCallsOff:
    'अभी यह सिर्फ़ उन नंबरों के लिए दिखता है जो सेव नहीं हैं। Android आपसे संपर्कों की अनुमति माँगेगा। ऐप उन्हें कभी नहीं पढ़ता।',
  contactCallsBlocked:
    'Android अब नहीं पूछेगा। सेटिंग खोलने के लिए टैप करें, फिर अनुमतियों में संपर्क को अनुमति दें।',
  contactCallsOn:
    'अब संपर्कों की कॉल आने पर भी Android ऐप को बताता है। ऐप आपके संपर्क कभी नहीं पढ़ता। बंद करने के लिए टैप करें और संपर्कों की अनुमति हटाएँ।',
  showExample: 'उदाहरण देखें',
  turnOff: 'फ़ोन की सेटिंग में बंद करें',
  callCardBlocked: 'बस एक और क़दम',
  callCardBlockedBody:
    'ऐप को दूसरे ऐप के ऊपर दिखने दें, ताकि कार्ड कॉल स्क्रीन पर आ सके।',
  allow: 'अनुमति दें',
  stillOff: 'यह अभी भी बंद है। चालू करने के लिए Find Phone Country चुनें।',
  shortNumber: 'छोटा नंबर',
  fakeTitle: 'शायद नकली नंबर',
  fakeBody: 'कोई असली नंबर ऐसा नहीं होता। कोड या पासवर्ड न बताएँ।',
  unverifiedTitle: 'कॉलर की पुष्टि नहीं हुई',
  unverifiedBody: 'नेटवर्क इस नंबर की पुष्टि नहीं कर सका। यह नकली हो सकता है।',
  expensiveTitle: 'वापस कॉल करना महंगा है',
  expensiveBody: 'इसमें सामान्य कॉल से बहुत ज़्यादा ख़र्च हो सकता है।',
  salesTitle: 'शायद बिक्री वाली कॉल',
  salesBody: 'यह शुरुआती अंक बिक्री और स्वचालित कॉल के लिए हैं।',
};

export default hi;
