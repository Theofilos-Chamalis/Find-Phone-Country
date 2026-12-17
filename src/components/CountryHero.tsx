import React from 'react';
import {
  I18nManager,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import {useMinute} from '../hooks/useMinute';
import {joinDetails, leftToRight, strings} from '../i18n';
import {localTime} from '../lib/localTime';
import type {Lookup} from '../lib/lookup';
import {fonts, radii, useTheme} from '../theme';
import {Appear} from './Appear';
import {Flag} from './Flag';
import {Icon} from './Icon';
import {Touchable} from './Touchable';
import {WorldMap} from './WorldMap';

const HEIGHT = 178;
const PIN_FROM_END = 0.24;
const PIN_FROM_TOP = 50;

const nameOf = ({country, status, callingCode}: Lookup): string =>
  country?.name ??
  (status === 'valid' ? strings.international : leftToRight(`+${callingCode}`));

const TimeThere = ({zones}: {zones: string[]}) => {
  const theme = useTheme();
  const time = localTime(zones, useMinute());
  return time ? (
    <Text style={[styles.time, {color: theme.onHeader}]}>
      {joinDetails(time.text, time.isNight ? strings.nightThere : undefined)}
    </Text>
  ) : null;
};

type Props = {
  result: Lookup | undefined;
  onShowCodes: (country: string) => void;
};

export const CountryHero = ({result, onShowCodes}: Props) => {
  const theme = useTheme();
  const {width} = useWindowDimensions();
  const country = result?.country?.id;
  const hasAreaCodes = result?.country?.hasAreaCodes;
  return (
    <View style={[styles.hero, {backgroundImage: theme.hero}]}>
      <WorldMap
        country={country}
        width={width}
        height={HEIGHT}
        focus={{end: width * PIN_FROM_END, top: PIN_FROM_TOP}}
        color={theme.map}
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
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    minHeight: HEIGHT,
    justifyContent: 'flex-end',
    overflow: 'hidden',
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
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 44,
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
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 23,
    marginTop: 2,
  },
});
