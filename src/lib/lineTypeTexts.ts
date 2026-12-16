import {strings} from '../i18n';
import type {LineType} from './lineType';
import type {Lookup} from './lookup';

export const LINE_TYPE_NAMES: Record<LineType, string> = {
  MOBILE: strings.typeMobile,
  FIXED_LINE: strings.typeLandline,
  FIXED_LINE_OR_MOBILE: strings.typeLandlineOrMobile,
  PREMIUM_RATE: strings.typePremium,
  TOLL_FREE: strings.typeTollFree,
  SHARED_COST: strings.typeSharedCost,
  VOIP: strings.typeVoip,
  VIRTUAL: strings.typeVirtual,
  PROMOTIONAL: strings.typePromotional,
  OFFICIAL: strings.typeOfficial,
  PERSONAL_NUMBER: strings.typePersonal,
  PAGER: strings.typePager,
  UAN: strings.typeCompany,
  VOICEMAIL: strings.typeVoicemail,
};

export const lineTypeNote = ({
  lineType,
  callingCode,
}: Lookup): string | undefined => {
  if (lineType === 'VIRTUAL') {
    return strings.virtualNote;
  }
  if (lineType === 'VOIP') {
    return callingCode === '1' ? strings.mayHaveSwitched : strings.voipNote;
  }
  return undefined;
};
