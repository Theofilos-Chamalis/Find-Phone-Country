import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import type {Segment} from '../lib/segments';
import {latinFonts, fonts, useTheme} from '../theme';

const LABELS: Record<Segment['kind'], string> = {
  country: strings.partCountry,
  area: strings.partArea,
  carrier: strings.partCarrier,
  line: strings.partLine,
};

export const NumberParts = ({segments}: {segments: Segment[]}) => {
  const theme = useTheme();
  return (
    <View
      accessible
      accessibilityLabel={segments
        .map(({kind, digits}) => `${LABELS[kind]} ${[...digits].join(' ')}`)
        .join(', ')}
      style={styles.row}
    >
      {segments.map(({kind, text}) => {
        const color =
          kind === 'country'
            ? theme.country
            : kind === 'line'
              ? theme.line
              : theme.area;
        return (
          <View key={kind}>
            <Text
              maxFontSizeMultiplier={1.3}
              style={[styles.digits, {color: theme.ink, borderColor: color}]}
            >
              {text}
            </Text>
            <Text style={[styles.label, {color: theme.muted}]}>
              {LABELS[kind]}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    direction: 'ltr',
    gap: 8,
    marginTop: 14,
    marginBottom: 8,
  },
  digits: {
    minWidth: 48,
    ...latinFonts.bold,
    fontSize: 26,
    lineHeight: 34,
    borderBottomWidth: 4,
    fontVariant: ['tabular-nums'],
  },
  label: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 22,
  },
});
