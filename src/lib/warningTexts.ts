import {strings} from '../i18n';
import type {Warning} from './warnings';

type WarningText = {
  title: string;
  body: string;
};

export const WARNING_TEXTS: Record<Warning, WarningText> = {
  fake: {title: strings.fakeTitle, body: strings.fakeBody},
  unverified: {title: strings.unverifiedTitle, body: strings.unverifiedBody},
  expensive: {title: strings.expensiveTitle, body: strings.expensiveBody},
  sales: {title: strings.salesTitle, body: strings.salesBody},
};
