import React, {useState} from 'react';
import {
  I18nManager,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import {useTimeThere} from '../hooks/useTimeThere';
import {leftToRight, strings} from '../i18n';
import type {Lookup} from '../lib/lookup';
import {edges, fonts, radii, texts, useTheme} from '../theme';
import {Appear} from './Appear';
import {Backdrop} from './Backdrop';
import {Flag} from './Flag';
import {Icon} from './Icon';
import {Touchable} from './Touchable';
import {Welcome} from './Welcome';
import {WorldMap} from './WorldMap';

const HEIGHT = 178;
const PIN_FROM_END = 0.24;
const PIN_FROM_TOP = 50;
const CALLERS = ['US', 'BR', 'GR', 'ZA', 'IN', 'JP', 'AU'];

const nameOf = ({country, status, callingCode}: Lookup): string =>
  country?.name ??
  (status === 'valid' ? strings.international : leftToRight(`+${callingCode}`));

const TimeThere = ({zones}: {zones: string[]}) => {
  const theme = useTheme();
  const time = useTimeThere(zones);
  return time ? (
    <Text style={[styles.time, {color: theme.onHeader}]}>{time}</Text>
  ) : null;
};

type Props = {
  result: Lookup | undefined;
  isWelcoming: boolean;
  onShowCodes: (country: string) => void;
};

export const CountryHero = ({result, isWelcoming, onShowCodes}: Props) => {
  const theme = useTheme();
  const {width} = useWindowDimensions();
  const [height, setHeight] = useState(HEIGHT);
  const country = result?.country?.id;
  const hasAreaCodes = result?.country?.hasAreaCodes;
  return (
    <View
      onLayout={({nativeEvent}) => setHeight(nativeEvent.layout.height)}
      style={styles.hero}
    >
      <Backdrop height={HEIGHT} stretchedTo={height} />
      <WorldMap
        country={country}
        width={width}
        height={HEIGHT}
        focus={{end: width * PIN_FROM_END, top: PIN_FROM_TOP}}
        color={theme.map}
        flags={isWelcoming ? CALLERS : undefined}
      />
      {result && (
        <View
          style={[
            styles.shade,
            {backgroundImage: theme.heroSide},
            I18nManager.isRTL && styles.mirrored,
          ]}
        />
      )}
      <View style={[styles.fade, {backgroundImage: theme.heroTop}]} />
      {result && (
        <Appear key={country ?? result.callingCode} style={styles.place}>
          <Touchable
            disabled={!hasAreaCodes}
            accessibilityRole={hasAreaCodes ? 'button' : 'header'}
            accessibilityHint={hasAreaCodes ? strings.areaCodes : undefined}
            accessibilityLiveRegion="polite"
            pressedColor={theme.headerPressed}
            onPress={() => country && onShowCodes(country)}
            style={styles.heading}
          >
            <Flag country={country} size={38} />
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.55}
              maxFontSizeMultiplier={1.3}
              style={[styles.country, {color: theme.onHeader}]}
            >
              {nameOf(result)}
            </Text>
            {hasAreaCodes && (
              <Icon name="map" color={theme.onHeader} size={20} />
            )}
          </Touchable>
          <TimeThere zones={result.timeZones} />
        </Appear>
      )}
      {isWelcoming && (
        <View style={styles.welcome}>
          <Welcome />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    minHeight: HEIGHT,
    justifyContent: 'flex-end',
  },
  fade: {
    position: 'absolute',
    top: 0,
    start: 0,
    end: 0,
    height: 36,
  },
  shade: {
    position: 'absolute',
    inset: 0,
  },
  mirrored: {
    transform: [{scaleX: -1}],
  },
  place: {
    paddingHorizontal: edges.text,
    paddingTop: 48,
    paddingBottom: radii.sheet + edges.box,
  },
  welcome: {
    paddingTop: HEIGHT - 6,
    paddingBottom: radii.sheet,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 12,
    marginHorizontal: -8,
    paddingHorizontal: 8,
    borderRadius: radii.control,
  },
  country: {
    flexShrink: 1,
    ...fonts.bold,
    fontSize: 34,
    lineHeight: 40,
  },
  time: {
    ...texts.item,
    marginTop: 2,
  },
});
