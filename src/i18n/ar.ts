import type {Strings} from './en';

const ar: Strings = {
  aboutApp: 'حول هذا التطبيق',
  toDark: 'التبديل إلى الوضع الداكن',
  toLight: 'التبديل إلى الوضع الفاتح',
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
  typeVoip: 'إنترنت (VoIP) أو تطبيق اتصال',
  typeVirtual: 'رقم افتراضي أو مؤقت',
  typePromotional: 'مكالمات ترويجية',
  typeOfficial: 'خدمة بنكية أو حكومية',
  voipNote: 'يعمل عبر الإنترنت',
  virtualNote: 'من شركة تؤجر الأرقام',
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
  dataTitle: 'بيانات مفتوحة',
  dataBody:
    'تأتي البلدان والمناطق وشركات الاتصالات والمناطق الزمنية من libphonenumber التابعة لشركة Google، أما الأرقام الافتراضية وأرقام VoIP فمن السجلات العامة لهيئات الاتصالات. الشركة المعروضة هي التي أصدرت الرقم أولًا، ويمكن الاحتفاظ بالرقم عند تغيير الشركة.',
  selectTitle: 'يعمل من التطبيقات الأخرى',
  selectBody: 'حدّد رقمًا في أي تطبيق آخر ثم اختر «معرفة بلد الرقم» من القائمة.',
  sourceCode: 'عرض الشفرة المصدرية',
  privacyPolicy: 'سياسة الخصوصية',
  writeDeveloper: 'مراسلة المطوّر',
  version: version => `الإصدار ${version}`,
  madeBy: name => `من تطوير ${name}`,

  callCard: 'أثناء رنين الهاتف',
  on: 'مفعّل',
  off: 'متوقف',
  callCardTitle: 'اعرف من يتصل قبل أن تجيب',
  callCardTip: 'البلد والمنطقة وتحذير من الأرقام المشبوهة أثناء رنين الهاتف.',
  turnOn: 'تفعيل',
  hideTip: 'إخفاء هذه النصيحة',
  cardShowsBody:
    'يظهر البلد والمنطقة والتوقيت المحلي على شاشة المكالمة، حتى عندما يكون الهاتف مقفلاً.',
  cardContactsBody:
    'تظهر البطاقة للأرقام التي لم تحفظها. بعد تشغيلها، يمكنك إضافة جهات الاتصال المحفوظة أيضاً.',
  cardWarnsBody:
    'يحذّر من الأرقام المزيفة والمكلفة وأرقام المبيعات. لا يمكنه كشف كل عمليات الاحتيال، فابقَ حذراً.',
  cardPrivateBody:
    'يعمل دون إنترنت. لا يرد التطبيق على مكالماتك ولا يحظرها ولا يسجلها.',
  oneCallerApp:
    'يسمح Android بتطبيق واحد فقط لمعرفة المتصل. يحل هذا محل تطبيقات مثل Truecaller، وقد يوقف تصفية المكالمات المزعجة في هاتفك.',
  callCardReady: 'تم التفعيل',
  callCardReadyBody:
    'تظهر البطاقة أثناء رنين الهاتف. اسحبها لتحريكها، أو مررها جانباً لإغلاقها.',
  contactCalls: 'إظهارها لجهات الاتصال المحفوظة أيضاً',
  contactCallsOff:
    'تظهر الآن فقط للأرقام التي لم تحفظها. سيطلب Android السماح بالوصول إلى جهات الاتصال. لا يقرأها التطبيق أبداً.',
  contactCallsBlocked:
    'لم يعد Android يسأل. اضغط لفتح الإعدادات، ثم اسمح بجهات الاتصال ضمن الأذونات.',
  contactCallsOn:
    'يُبلغ Android التطبيق الآن عندما تتصل جهة اتصال. لا يقرأ التطبيق جهات اتصالك أبداً. للإيقاف، اضغط وأزل إذن جهات الاتصال.',
  showExample: 'عرض مثال',
  turnOff: 'إيقاف من إعدادات الهاتف',
  callCardBlocked: 'خطوة أخيرة',
  callCardBlockedBody:
    'اسمح للتطبيق بالظهور فوق التطبيقات الأخرى حتى تظهر البطاقة على شاشة المكالمة.',
  allow: 'سماح',
  stillOff: 'لا يزال متوقفاً. اختر Find Phone Country لتفعيله.',
  shortNumber: 'رقم قصير',
  fakeTitle: 'رقم مزيف على الأرجح',
  fakeBody: 'لا يوجد رقم حقيقي بهذا الشكل. لا تشارك الرموز أو كلمات المرور.',
  unverifiedTitle: 'المتصل غير مؤكد',
  unverifiedBody: 'لم تتمكن الشبكة من تأكيد هذا الرقم. قد يكون مزيفاً.',
  expensiveTitle: 'معاودة الاتصال مكلفة',
  expensiveBody: 'قد تكلف أكثر بكثير من مكالمة عادية.',
  salesTitle: 'مكالمة مبيعات على الأرجح',
  salesBody: 'هذه البادئة مخصصة للمبيعات والمكالمات الآلية.',
};

export default ar;
