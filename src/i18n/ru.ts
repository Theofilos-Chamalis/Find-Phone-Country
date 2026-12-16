import type {Strings} from './en';

const ru: Strings = {
  aboutApp: 'О приложении',
  close: 'Закрыть',
  cancel: 'Отмена',
  phoneNumber: 'Номер телефона',
  clearNumber: 'Стереть номер',
  countryButton: name => `Страна: ${name}. Изменить`,
  notSet: 'не выбрана',
  paste: 'Вставить',
  contacts: 'Контакты',
  hint: 'Кто звонил? Введите или вставьте номер, чтобы узнать страну, регион, оператора и местное время. Работает без интернета.',

  recent: 'Недавние',
  clear: 'Очистить',
  clearRecent: 'Очистить недавние номера',
  clearTitle: 'Очистить недавние номера?',
  clearBody: 'Они будут удалены с этого телефона. Отменить это нельзя.',
  yesterday: 'Вчера',
  showsDetails: 'Снова показывает подробности',
  removeRecent: number => `Убрать ${number} из недавних`,

  nothingToPaste: 'В буфере обмена нет номера телефона',
  contactsFailed: 'Не удалось открыть контакты',
  noApp: 'Нет приложения, которое может это открыть',

  partCountry: 'страна',
  partArea: 'регион',
  partCarrier: 'сеть',
  partLine: 'абонент',

  incomplete: 'Продолжайте вводить. Номер ещё не полный.',
  tooLong: 'В этом номере слишком много цифр.',
  invalid: 'Таких номеров не бывает. Проверьте цифры.',
  international: 'Международный',

  area: 'Регион',
  type: 'Тип',
  carrier: 'Оператор',
  mayHaveSwitched: 'С тех пор мог смениться',
  localTime: 'Местное время',
  nightThere: 'Там сейчас ночь',
  dialledLocally: 'Внутри страны',

  typeMobile: 'Мобильный',
  typeLandline: 'Городской',
  typeLandlineOrMobile: 'Городской или мобильный',
  typePremium: 'Платный номер',
  typeTollFree: 'Бесплатный номер',
  typeSharedCost: 'С разделением оплаты',
  typeVoip: 'Интернет-телефония',
  typePersonal: 'Персональный номер',
  typePager: 'Пейджер',
  typeCompany: 'Номер компании',
  typeVoicemail: 'Голосовая почта',

  call: 'Позвонить',
  callHint: 'Открывает приложение «Телефон»',
  message: 'Написать',
  messageHint: 'Открывает приложение для сообщений',
  copy: 'Копировать',
  copyHint: 'Копирует номер целиком',
  copied: 'Готово',
  search: 'Искать',
  searchHint: 'Ищет этот номер в интернете',

  yourCountry: 'Ваша страна',
  searchCountries: 'Поиск стран',
  countryOrCode: 'Страна или код',
  noCountry: query => `Нет страны по запросу «${query}».`,

  about: 'О приложении',
  privateTitle: 'Приватно и без интернета',
  privateBody:
    'Все проверки выполняются на этом телефоне. У приложения нет доступа к интернету, поэтому номера никуда не передаются.',
  dataTitle: 'Открытые данные Google',
  dataBody:
    'Страны, регионы, операторы и часовые пояса взяты из libphonenumber. Показан оператор, который выдал номер изначально: при смене оператора номер можно сохранить.',
  selectTitle: 'Работает из других приложений',
  selectBody:
    'Выделите номер в любом приложении и выберите в меню «Найти страну номера».',
  sourceCode: 'Посмотреть исходный код',
  writeDeveloper: 'Написать разработчику',
  version: version => `Версия ${version}`,
  madeBy: name => `Автор: ${name}`,
};

export default ru;
