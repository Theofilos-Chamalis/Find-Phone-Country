import { useColorScheme } from 'react-native';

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
};

export type Theme = typeof light;

export const useTheme = (): Theme =>
  useColorScheme() === 'dark' ? dark : light;

export const fonts = {
  medium: 'IBMPlexSansCondensed-Medium',
  bold: 'IBMPlexSansCondensed-Bold',
};
