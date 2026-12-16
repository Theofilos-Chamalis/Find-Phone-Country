import React, {useEffect} from 'react';
import {Animated, StyleSheet, Text, useAnimatedValue, View} from 'react-native';

import {strings} from '../i18n';
import {timing} from '../lib/motion';
import type {Segment} from '../lib/segments';
import {latinFonts, fonts, useTheme} from '../theme';

const LABELS: Record<Segment['kind'], string> = {
  country: strings.partCountry,
  area: strings.partArea,
  carrier: strings.partCarrier,
  line: strings.partLine,
};

const GROW_MS = 420;
const FIRST_AFTER_MS = 180;
const STEP_MS = 110;

const Underline = ({color, order}: {color: string; order: number}) => {
  const grown = useAnimatedValue(0);

  useEffect(() => {
    const animation = timing(grown, 1, {
      duration: GROW_MS,
      delay: FIRST_AFTER_MS + order * STEP_MS,
    });
    animation.start();
    return () => animation.stop();
  }, [grown, order]);

  return (
    <Animated.View
      style={[
        styles.underline,
        {backgroundColor: color, transform: [{scaleX: grown}]},
      ]}
    />
  );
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
            <Underline color={color} order={order} />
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
    transformOrigin: 'left',
  },
  label: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 22,
  },
});
