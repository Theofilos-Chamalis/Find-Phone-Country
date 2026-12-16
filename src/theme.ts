import {useColorScheme, type TextStyle} from 'react-native';

import {language} from './i18n';

const light = {
  header: '#1B57D6',
  onHeader: '#FFFFFF',
  headerRule: '#FFFFFF40',
  headerPressed: '#FFFFFF26',
  field: '#FFFFFF',
  fieldInk: '#15181E',
  fieldMuted: '#5F6672',
  fieldPressed: '#E9EBEF',
  page: '#FFFFFF',
  ink: '#15181E',
  muted: '#5F6672',
  rule: '#DFE2E7',
  pressed: '#EEF0F3',
  accent: '#1B57D6',
  accentPressed: '#1546AE',
  onAccent: '#FFFFFF',
  line: '#A3A9B4',
  sheet: '#FFFFFF',
  inset: '#F1F2F5',
  caution: '#7A4300',
  cautionSoft: '#FFF0D2',
  error: '#BF2430',
  danger: '#BF2430',
  dangerPressed: '#9E1B26',
  onDanger: '#FFFFFF',
  notice: '#15181E',
  noticeInk: '#FFFFFF',
};

const dark: typeof light = {
  header: '#1D1F23',
  onHeader: '#F0F1F3',
  headerRule: '#3A3D44',
  headerPressed: '#2C2F35',
  field: '#2C2F35',
  fieldInk: '#F0F1F3',
  fieldMuted: '#A2A7B0',
  fieldPressed: '#3A3D44',
  page: '#131416',
  ink: '#F0F1F3',
  muted: '#A2A7B0',
  rule: '#2C2F35',
  pressed: '#212328',
  accent: '#8DB2FF',
  accentPressed: '#B3CBFF',
  onAccent: '#131416',
  line: '#666B75',
  sheet: '#1D1F23',
  inset: '#2C2F35',
  caution: '#F5C77E',
  cautionSoft: '#33281A',
  error: '#FF9AA0',
  danger: '#C93A44',
  dangerPressed: '#A92D37',
  onDanger: '#FFFFFF',
  notice: '#F0F1F3',
  noticeInk: '#131416',
};

export type Theme = typeof light;

export const useTheme = (): Theme =>
  useColorScheme() === 'dark' ? dark : light;

export const LOGO_BACKGROUND = 'linear-gradient(180deg, #2F7BFF, #0B2C8A)';

export const callColors = {
  normal: '#1B57D6',
  caution: '#8A4A00',
  danger: '#B3202C',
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
