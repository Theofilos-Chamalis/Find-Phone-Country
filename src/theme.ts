import {useColorScheme, type TextStyle} from 'react-native';

import {language} from './i18n';

const light = {
  header: 'linear-gradient(180deg, #3D83FF, #2163EA)',
  hero: 'linear-gradient(180deg, #2163EA, #123FAE)',
  heroTop: 'linear-gradient(180deg, #2163EA, #2163EA00)',
  heroSide: 'linear-gradient(90deg, #1A52CBD9, #1A52CB00 70%)',
  map: '#FFFFFF66',
  onHeader: '#FFFFFF',
  headerButton: '#FFFFFF26',
  headerPressed: '#FFFFFF4D',
  field: '#FFFFFF',
  fieldInk: '#0C1B3D',
  fieldMuted: '#5A6785',
  fieldSoft: '#EAF0FC',
  fieldPressed: '#D3E0FB',
  page: '#EEF3FC',
  card: '#FFFFFF',
  shadow: '0 6px 20px #0C1B3D1A',
  ink: '#0C1B3D',
  muted: '#56637F',
  rule: '#E2E8F4',
  pressed: '#E1E9F8',
  accent: '#1D5FE0',
  accentPressed: '#1748B0',
  onAccent: '#FFFFFF',
  soft: '#DFEAFF',
  line: '#8391AE',
  handle: '#A3AFC7',
  thumb: '#FFFFFF',
  trackOff: '#AAB6CD',
  trackOn: '#1D5FE0',
  neutral: '#D5DDEC',
  sheet: '#FFFFFF',
  inset: '#EEF3FC',
  caution: '#7A4300',
  cautionSoft: '#FFF0D2',
  safe: '#1B6E38',
  safeSoft: '#E6F5EB',
  error: '#BF2430',
  danger: '#C8202B',
  dangerPressed: '#A81822',
  onDanger: '#FFFFFF',
  notice: '#0C1B3D',
  noticeInk: '#FFFFFF',
};

const dark: typeof light = {
  header: 'linear-gradient(180deg, #2253C4, #173F9C)',
  hero: 'linear-gradient(180deg, #173F9C, #0B1E52)',
  heroTop: 'linear-gradient(180deg, #173F9C, #173F9C00)',
  heroSide: 'linear-gradient(90deg, #112F78D9, #112F7800 70%)',
  map: '#8DBAFF5C',
  onHeader: '#FFFFFF',
  headerButton: '#FFFFFF1F',
  headerPressed: '#FFFFFF40',
  field: '#0A1840',
  fieldInk: '#FFFFFF',
  fieldMuted: '#A6B4D6',
  fieldSoft: '#182B62',
  fieldPressed: '#28448A',
  page: '#070E20',
  card: '#111C39',
  shadow: '0 0 0 #00000000',
  ink: '#EEF3FF',
  muted: '#9FADCF',
  rule: '#202E55',
  pressed: '#1B294E',
  accent: '#8DBAFF',
  accentPressed: '#B3D1FF',
  onAccent: '#070E20',
  soft: '#1C3169',
  line: '#5F6E96',
  handle: '#5F6E96',
  thumb: '#FFFFFF',
  trackOff: '#465581',
  trackOn: '#3F7DF0',
  neutral: '#33426F',
  sheet: '#111C39',
  inset: '#1B294E',
  caution: '#FFCF85',
  cautionSoft: '#3B2A0C',
  safe: '#7FD89C',
  safeSoft: '#12301F',
  error: '#FF9AA0',
  danger: '#D93A44',
  dangerPressed: '#B92D37',
  onDanger: '#FFFFFF',
  notice: '#EEF3FF',
  noticeInk: '#0C1B3D',
};

export type Theme = typeof light;

export const useTheme = (): Theme =>
  useColorScheme() === 'dark' ? dark : light;

export const radii = {
  card: 22,
  control: 16,
  sheet: 28,
};

export const LOGO_BACKGROUND = 'linear-gradient(180deg, #2F7BFF, #0B2C8A)';

export const callBackgrounds = {
  normal: 'linear-gradient(150deg, #2E72F5, #1238A0)',
  caution: 'linear-gradient(150deg, #AE5209, #702F02)',
  danger: 'linear-gradient(150deg, #C92A37, #7F0F22)',
};

export const callColors = {
  screen: '#23262B',
  answer: '#1F8A44',
  ink: '#FFFFFF',
  faint: '#FFFFFFE0',
  rule: '#FFFFFF40',
  button: '#FFFFFF26',
  pressed: '#FFFFFF4D',
  map: '#FFFFFF33',
};

export const pinColors = {
  ring: '#FFFFFF',
  centre: '#1D5FE0',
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

export const texts = {
  title: {...fonts.bold, fontSize: 24, lineHeight: 32},
  heading: {...fonts.bold, fontSize: 20, lineHeight: 26},
  label: {...fonts.bold, fontSize: 17, lineHeight: 24},
  item: {...fonts.medium, fontSize: 17, lineHeight: 24},
  body: {...fonts.medium, fontSize: 16, lineHeight: 22},
  note: {...fonts.medium, fontSize: 15, lineHeight: 20},
  caption: {...fonts.bold, fontSize: 15, lineHeight: 20},
  number: {
    ...latinFonts.bold,
    fontSize: 18,
    lineHeight: 24,
    fontVariant: ['tabular-nums'],
  },
} satisfies Record<string, TextStyle>;

export const edges = {
  box: 16,
  text: 20,
};
