import {useColorScheme, type TextStyle} from 'react-native';

import {language} from './i18n';

const light = {
  header: 'linear-gradient(160deg, #2567EE, #1742B8)',
  onHeader: '#FFFFFF',
  headerButton: '#FFFFFF26',
  headerPressed: '#FFFFFF4D',
  field: '#FFFFFF',
  fieldInk: '#0C1B3D',
  fieldMuted: '#5A6785',
  fieldPressed: '#E1EBFF',
  page: '#F3F6FC',
  card: '#FFFFFF',
  ink: '#0C1B3D',
  muted: '#5A6785',
  rule: '#E2E8F4',
  pressed: '#E1E8F6',
  accent: '#1D5FE0',
  accentPressed: '#1748B0',
  onAccent: '#FFFFFF',
  soft: '#E1EBFF',
  softPressed: '#C9DAFF',
  line: '#8E9AB5',
  sheet: '#FFFFFF',
  sheetCard: '#F3F6FC',
  caution: '#8A4B00',
  cautionSoft: '#FFF1D6',
  danger: '#C8202B',
  dangerPressed: '#A81822',
  dangerSoft: '#FCE4E5',
  dangerInk: '#C8202B',
  onDanger: '#FFFFFF',
  notice: '#0C1B3D',
  noticeInk: '#FFFFFF',
};

const dark: typeof light = {
  header: 'linear-gradient(160deg, #14357F, #0B1D4D)',
  onHeader: '#FFFFFF',
  headerButton: '#FFFFFF1C',
  headerPressed: '#FFFFFF40',
  field: '#0A1638',
  fieldInk: '#FFFFFF',
  fieldMuted: '#9AA8CB',
  fieldPressed: '#1A2D5E',
  page: '#080F22',
  card: '#111B36',
  ink: '#EEF3FF',
  muted: '#9AA8CB',
  rule: '#1F2C50',
  pressed: '#1B2747',
  accent: '#7FB2FF',
  accentPressed: '#A9CBFF',
  onAccent: '#080F22',
  soft: '#1A2D5E',
  softPressed: '#26407F',
  line: '#5F6E96',
  sheet: '#111B36',
  sheetCard: '#1A2647',
  caution: '#FFCF85',
  cautionSoft: '#3B2A0C',
  danger: '#D93A44',
  dangerPressed: '#B92D37',
  dangerSoft: '#42201F',
  dangerInk: '#FF9AA0',
  onDanger: '#FFFFFF',
  notice: '#EEF3FF',
  noticeInk: '#0C1B3D',
};

export type Theme = typeof light;

export const useTheme = (): Theme =>
  useColorScheme() === 'dark' ? dark : light;

export const gradients = {
  logo: 'linear-gradient(180deg, #2F7BFF, #0B2C8A)',
  calm: 'linear-gradient(150deg, #2567EE, #1238A0)',
  caution: 'linear-gradient(150deg, #A84E08, #6E2F02)',
  danger: 'linear-gradient(150deg, #C92A37, #7F0F22)',
};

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
