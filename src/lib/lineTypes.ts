import {strings} from '../i18n';
import type {LineType} from './lookup';

export const LINE_TYPES: Record<LineType, string> = {
  MOBILE: strings.typeMobile,
  FIXED_LINE: strings.typeLandline,
  FIXED_LINE_OR_MOBILE: strings.typeLandlineOrMobile,
  PREMIUM_RATE: strings.typePremium,
  TOLL_FREE: strings.typeTollFree,
  SHARED_COST: strings.typeSharedCost,
  VOIP: strings.typeVoip,
  PERSONAL_NUMBER: strings.typePersonal,
  PAGER: strings.typePager,
  UAN: strings.typeCompany,
  VOICEMAIL: strings.typeVoicemail,
};
