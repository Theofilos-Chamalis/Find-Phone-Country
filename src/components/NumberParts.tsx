import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import type {Segment} from '../lib/segments';
import {latinFonts, texts, useTheme} from '../theme';
import {Appear} from './Appear';

const LABELS: Record<Segment['kind'], string> = {
  country: strings.partCountry,
  area: strings.partArea,
  carrier: strings.partCarrier,
  line: strings.partLine,
};

const FIRST_AFTER_MS = 180;
const STEP_MS = 110;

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
      {segments.map(({kind, text}, order) => {
        const color =
          kind === 'country'
            ? theme.ink
            : kind === 'line'
              ? theme.line
              : theme.accent;
        return (
          <View key={kind}>
            <Text
              maxFontSizeMultiplier={1.3}
              style={[styles.digits, {color: theme.ink}]}
            >
              {text}
            </Text>
            <Appear
              kind="grow"
              delay={FIRST_AFTER_MS + order * STEP_MS}
              style={[styles.underline, {backgroundColor: color}]}
            />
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
    alignSelf: 'flex-start',
    gap: 14,
    marginBottom: 10,
  },
  digits: {
    minWidth: 48,
    ...latinFonts.bold,
    fontSize: 26,
    lineHeight: 34,
    fontVariant: ['tabular-nums'],
  },
  underline: {
    height: 4,
    borderRadius: 2,
    marginBottom: 4,
    transformOrigin: 'left',
  },
  label: {
    ...texts.note,
  },
});
