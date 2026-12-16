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
import {fonts, useTheme} from '../theme';
import {Appear} from './Appear';
import {Flag} from './Flag';
import {WorldMap} from './WorldMap';

const HEIGHT = 178;
const PIN_FROM_EDGE = 0.24;
const PIN_FROM_TOP = 50;

const nameOf = ({country, status, callingCode}: Lookup): string =>
  country?.name ??
  (status === 'valid' ? strings.international : leftToRight(`+${callingCode}`));

const TimeThere = ({zones}: {zones: string[]}) => {
  const time = localTime(zones, useMinute());
  return time ? (
    <Text style={styles.time}>
      {joinDetails(time.text, time.isNight ? strings.nightThere : undefined)}
    </Text>
  ) : null;
};

export const CountryHero = ({result}: {result: Lookup | undefined}) => {
  const theme = useTheme();
  const {width} = useWindowDimensions();
  const country = result?.country?.id;
  return (
    <View style={[styles.hero, {backgroundImage: theme.hero}]}>
      <WorldMap
        country={country}
        width={width}
        height={HEIGHT}
        focus={{
          x: width * (I18nManager.isRTL ? PIN_FROM_EDGE : 1 - PIN_FROM_EDGE),
          y: PIN_FROM_TOP,
        }}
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
          <View style={styles.heading} accessibilityLiveRegion="polite">
            <Flag country={country} size={38} />
            <Text
              accessibilityRole="header"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.55}
              maxFontSizeMultiplier={1.3}
              style={styles.country}
            >
              {nameOf(result)}
            </Text>
          </View>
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
    gap: 12,
  },
  country: {
    flexShrink: 1,
    ...fonts.bold,
    fontSize: 34,
    lineHeight: 40,
    color: '#FFFFFF',
  },
  time: {
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 23,
    marginTop: 2,
    color: '#FFFFFF',
  },
});
