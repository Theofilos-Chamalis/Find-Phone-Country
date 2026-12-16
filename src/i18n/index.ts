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
