import type {Strings} from './en';

const ar: Strings = {
  aboutApp: 'حول هذا التطبيق',
  close: 'إغلاق',
  cancel: 'إلغاء',
  phoneNumber: 'رقم الهاتف',
  clearNumber: 'مسح الرقم',
  countryButton: name => `البلد: ${name}. تغيير`,
  notSet: 'غير محدد',
  paste: 'لصق',
  contacts: 'جهات الاتصال',
  hint: 'من اتصل بك؟ اكتب الرقم أو الصقه لمعرفة بلده ومنطقته وشركة الاتصالات والتوقيت المحلي. يعمل دون إنترنت.',

  recent: 'الأخيرة',
  clear: 'مسح',
  clearRecent: 'مسح الأرقام الأخيرة',
  clearTitle: 'هل تريد مسح الأرقام الأخيرة؟',
  clearBody: 'ستُزال من هذا الهاتف، ولا يمكن التراجع عن ذلك.',
  yesterday: 'أمس',
  showsDetails: 'يعرض التفاصيل مرة أخرى',
  removeRecent: number => `إزالة ${number} من الأرقام الأخيرة`,

  nothingToPaste: 'لا يوجد رقم هاتف للصقه',
  contactsFailed: 'تعذّر فتح جهات الاتصال',
  noApp: 'لا يوجد تطبيق يمكنه فتح هذا',

  partCountry: 'البلد',
  partArea: 'المنطقة',
  partCarrier: 'الشبكة',
  partLine: 'الخط',

  incomplete: 'تابع الكتابة. الرقم غير مكتمل بعد.',
  tooLong: 'يحتوي هذا الرقم على أرقام أكثر من اللازم.',
  invalid: 'لا يوجد رقم حقيقي بهذا الشكل. تحقّق من الأرقام.',
  international: 'دولي',

  area: 'المنطقة',
  type: 'النوع',
  carrier: 'شركة الاتصالات',
  mayHaveSwitched: 'ربما تغيّرت منذ ذلك الحين',
  localTime: 'التوقيت المحلي',
  nightThere: 'الوقت ليل هناك',
  dialledLocally: 'من داخل البلد',

  typeMobile: 'هاتف محمول',
  typeLandline: 'هاتف ثابت',
  typeLandlineOrMobile: 'ثابت أو محمول',
  typePremium: 'رقم بتكلفة إضافية',
  typeTollFree: 'رقم مجاني',
  typeSharedCost: 'تكلفة مشتركة',
  typeVoip: 'هاتف عبر الإنترنت',
  typePersonal: 'رقم شخصي',
  typePager: 'جهاز نداء',
  typeCompany: 'رقم شركة',
  typeVoicemail: 'بريد صوتي',

  call: 'اتصال',
  callHint: 'يفتح تطبيق الهاتف',
  message: 'رسالة',
  messageHint: 'يفتح تطبيق الرسائل',
  copy: 'نسخ',
  copyHint: 'ينسخ الرقم كاملًا',
  copied: 'تم النسخ',
  search: 'بحث',
  searchHint: 'يبحث عن هذا الرقم على الويب',

  yourCountry: 'بلدك',
  searchCountries: 'البحث عن بلد',
  countryOrCode: 'البلد أو الرمز',
  noCountry: query => `لا يوجد بلد يطابق «${query}».`,

  about: 'حول التطبيق',
  privateTitle: 'خصوصية تامة ودون إنترنت',
  privateBody:
    'تتم كل عمليات البحث على هذا الهاتف. لا يملك التطبيق إذن الوصول إلى الإنترنت، لذا لا تغادر أرقامك هاتفك أبدًا.',
  dataTitle: 'بيانات مفتوحة من Google',
  dataBody:
    'تأتي البلدان والمناطق وشركات الاتصالات والمناطق الزمنية من libphonenumber. الشركة المعروضة هي التي أصدرت الرقم أولًا، ويمكن الاحتفاظ بالرقم عند تغيير الشركة.',
  selectTitle: 'يعمل من التطبيقات الأخرى',
  selectBody: 'حدّد رقمًا في أي تطبيق آخر ثم اختر «معرفة بلد الرقم» من القائمة.',
  sourceCode: 'عرض الشفرة المصدرية',
  writeDeveloper: 'مراسلة المطوّر',
  version: version => `الإصدار ${version}`,
  madeBy: name => `من تطوير ${name}`,
};

export default ar;
