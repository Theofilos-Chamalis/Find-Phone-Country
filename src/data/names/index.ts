import type {PrefixTable} from '../../lib/prefixes';
import {names as ar} from './ar';
import {names as de} from './de';
import {names as es} from './es';
import {names as fr} from './fr';
import {names as hi} from './hi';
import {names as id} from './id';
import {names as pt} from './pt';
import {names as ru} from './ru';
import {names as tr} from './tr';

export type LocalNames = {
  countries: () => Record<string, string>;
  areas: Record<string, (() => PrefixTable) | undefined>;
};

export const localNames: Record<string, LocalNames | undefined> = {
  ar,
  de,
  es,
  fr,
  hi,
  id,
  pt,
  ru,
  tr,
};
