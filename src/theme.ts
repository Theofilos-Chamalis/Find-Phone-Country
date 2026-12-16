import {useColorScheme, type TextStyle} from 'react-native';

import {language} from './i18n';

const light = {
  dark: false,
  page: '#F5F6F7',
  ink: '#15171A',
  muted: '#565D65',
  leader: '#A9B0B7',
  rule: '#D9DDE1',
  pressed: '#E6E9EC',
  panel: '#FFD21F',
  panelInk: '#15171A',
  panelMuted: '#5C4B00',
  panelPressed: '#F2C300',
  country: '#15171A',
  area: '#C8202B',
  line: '#A9B0B7',
  sheet: '#FFFFFF',
  card: '#F1F3F5',
  badge: '#FFEDA3',
  badgeInk: '#5C4B00',
  danger: '#C8202B',
  dangerPressed: '#A81822',
  dangerBadge: '#FCE4E5',
  onDanger: '#FFFFFF',
  notice: '#22272B',
  noticeInk: '#F2F3F4',
};

const dark: typeof light = {
  dark: true,
  page: '#121416',
  ink: '#F2F3F4',
  muted: '#A3ABB3',
  leader: '#5A626A',
  rule: '#2C3136',
  pressed: '#23282C',
  panel: '#1E2225',
  panelInk: '#FFD21F',
  panelMuted: '#B5A566',
  panelPressed: '#2E3337',
  country: '#FFD21F',
  area: '#FF7A80',
  line: '#5A626A',
  sheet: '#1B1F22',
  card: '#272C30',
  badge: '#3A3413',
  badgeInk: '#FFD21F',
  danger: '#D93A44',
  dangerPressed: '#B92D37',
  dangerBadge: '#42201F',
  onDanger: '#FFFFFF',
  notice: '#F2F3F4',
  noticeInk: '#15171A',
};

export type Theme = typeof light;

export const useTheme = (): Theme =>
  useColorScheme() === 'dark' ? dark : light;

type Fonts = Record<'medium' | 'bold', TextStyle>;

export const latinFonts: Fonts = {
  medium: {fontFamily: 'IBMPlexSansCondensed-Medium'},
  bold: {fontFamily: 'IBMPlexSansCondensed-Bold'},
};

const systemFonts: Fonts = {
  medium: {fontFamily: 'sans-serif', fontWeight: '500'},
  bold: {fontFamily: 'sans-serif', fontWeight: '700'},
};

export const fonts = ['ar', 'hi', 'ru'].includes(language)
  ? systemFonts
  : latinFonts;

export const launcherYellow = '#FFD21F';
