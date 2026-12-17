import PhoneTools from '../native/NativePhoneTools';
import ar from './ar';
import de from './de';
import en, {type Strings} from './en';
import es from './es';
import fr from './fr';
import hi from './hi';
import id from './id';
import pt from './pt';
import ru from './ru';
import tr from './tr';

const languages = {ar, de, en, es, fr, hi, id, pt, ru, tr};

export type Language = keyof typeof languages;

const chosen = PhoneTools.getLanguage();

export const language: Language =
  chosen in languages ? (chosen as Language) : 'en';

export const strings: Strings = languages[language];

export const dateLocale = `${language === 'en' ? 'en-GB' : language}-u-nu-latn`;

export const leftToRight = (text: string): string => `⁦${text}⁩`;

const isRightToLeft = language === 'ar';

export const comma = isRightToLeft ? '، ' : ', ';

const joinWith =
  (separator: string) =>
  (...parts: (string | false | undefined)[]): string => {
    const known = parts.filter((part): part is string => !!part);
    return known.length && isRightToLeft
      ? `\u200F${known.map(part => `\u2068${part}\u2069`).join(separator)}`
      : known.join(separator);
  };

export const joinDetails = joinWith(' · ');

export const joinFlag = joinWith('  ');

export const joinPlaces = joinWith(comma);
