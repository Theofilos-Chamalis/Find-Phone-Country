import PhoneTools from '../native/NativePhoneTools';
import type {Lookup} from './lookup';

export type ChatApp = {
  id: string;
  name: string;
  color: string;
  linkFor?: (result: Lookup) => string;
  needsPaste?: boolean;
  onlyCode?: string;
};

const digitsOf = ({e164}: Lookup) => e164.slice(1);

const whatsApp = (result: Lookup) => `https://wa.me/${digitsOf(result)}`;

const telegram = (result: Lookup) => `tg://resolve?phone=${digitsOf(result)}`;

const CHAT_APPS: ChatApp[] = [
  {
    id: 'com.whatsapp',
    name: 'WhatsApp',
    color: '#1F8A44',
    linkFor: whatsApp,
  },
  {
    id: 'com.whatsapp.w4b',
    name: 'WhatsApp Business',
    color: '#12705F',
    linkFor: whatsApp,
  },
  {
    id: 'org.telegram.messenger',
    name: 'Telegram',
    color: '#1C7FB8',
    linkFor: telegram,
  },
  {
    id: 'org.telegram.messenger.web',
    name: 'Telegram',
    color: '#1C7FB8',
    linkFor: telegram,
  },
  {
    id: 'com.viber.voip',
    name: 'Viber',
    color: '#6A4FCF',
    linkFor: result => `viber://chat?number=%2B${digitsOf(result)}`,
  },
  {
    id: 'org.thoughtcrime.securesms',
    name: 'Signal',
    color: '#2C5FE0',
    linkFor: ({e164}) => `sgnl://signal.me/#p/${e164}`,
  },
  {
    id: 'com.aratai.chat',
    name: 'Arattai',
    color: '#A86400',
    linkFor: ({callingCode, nationalDigits}) =>
      `https://aratt.ai/message/${callingCode}-${nationalDigits}`,
  },
  {
    id: 'com.zing.zalo',
    name: 'Zalo',
    color: '#0A68E8',
    linkFor: result => `https://zalo.me/${digitsOf(result)}`,
    onlyCode: '84',
  },
  {
    id: 'jp.naver.line.android',
    name: 'LINE',
    color: '#05823C',
    linkFor: () => 'https://line.me/R/nv/addFriends',
    needsPaste: true,
  },
  {
    id: 'com.tencent.mm',
    name: 'WeChat',
    color: '#078446',
    needsPaste: true,
  },
  {
    id: 'com.kakao.talk',
    name: 'KakaoTalk',
    color: '#3C1E1E',
    needsPaste: true,
  },
];

export const findInstalledChatApps = (): string[] =>
  PhoneTools.findInstalled(CHAT_APPS.map(({id}) => id));

export const chatAppsFor = (
  {callingCode}: Lookup,
  installed: string[],
): ChatApp[] =>
  CHAT_APPS.filter(
    ({id, onlyCode}) =>
      installed.includes(id) && (!onlyCode || onlyCode === callingCode),
  );

export const openChat = (app: ChatApp, result: Lookup): boolean => {
  if (app.needsPaste) {
    PhoneTools.writeClipboard(result.e164);
  }
  const hasOpened = PhoneTools.openApp(app.id, app.linkFor?.(result) ?? null);
  return hasOpened || (!!app.needsPaste && PhoneTools.openApp(app.id, null));
};
