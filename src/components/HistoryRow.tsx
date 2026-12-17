import React, {useState} from 'react';
import {Animated, Pressable, StyleSheet, Text, View} from 'react-native';

import {useCollapse} from '../hooks/useCollapse';
import {joinDetails, joinPlaces, leftToRight, strings} from '../i18n';
import type {HistoryEntry} from '../lib/history';
import {whenSeen} from '../lib/localTime';
import {lookup} from '../lib/lookup';
import {WARNING_TEXTS} from '../lib/warningTexts';
import {latinFonts, fonts, radii, useTheme} from '../theme';
import {Flag} from './Flag';
import {RoundButton} from './RoundButton';

type Props = {
  entry: HistoryEntry;
  isFirst: boolean;
  isLast: boolean;
  onOpen: (number: string) => void;
  onRemove: (number: string) => void;
};

const MAX_FONT_SCALE = 1.15;

const describeCalls = ({calls, warning, isSilenced}: HistoryEntry): string =>
  calls
    ? joinDetails(
        calls === 1 ? strings.calledOnce : strings.called(String(calls)),
        warning && WARNING_TEXTS[warning].title,
        isSilenced ? strings.silenced : undefined,
      )
    : '';

export const HistoryRow = ({
  entry,
  isFirst,
  isLast,
  onOpen,
  onRemove,
}: Props) => {
  const theme = useTheme();
  const [isPressed, setIsPressed] = useState(false);
  const result = lookup(entry.number, undefined);
  const place = joinPlaces(result?.area, result?.country?.name);
  const calls = describeCalls(entry);
  const {collapse, onLayout, style} = useCollapse(() => onRemove(entry.number));
  return (
    <Animated.View
      onLayout={onLayout}
      style={[
        styles.row,
        {backgroundColor: isPressed ? theme.pressed : theme.card},
        isFirst && styles.first,
        isLast && styles.last,
        style,
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityHint={strings.showsDetails}
        onPress={() => onOpen(entry.number)}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        style={styles.main}
      >
        <Flag country={result?.country?.id} size={26} />
        <View style={styles.texts}>
          <View style={styles.top}>
            <Text
              numberOfLines={1}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
              style={[styles.number, {color: theme.ink}]}
            >
              {leftToRight(result?.international ?? entry.number)}
            </Text>
            <Text
              maxFontSizeMultiplier={MAX_FONT_SCALE}
              style={[styles.place, {color: theme.muted}]}
            >
              {whenSeen(entry.at, strings.yesterday)}
            </Text>
          </View>
          <Text numberOfLines={1} style={[styles.place, {color: theme.muted}]}>
            {joinDetails(place, result?.carrier)}
          </Text>
          {calls !== '' && (
            <Text
              numberOfLines={1}
              style={[
                styles.place,
                {color: entry.warning ? theme.caution : theme.accent},
              ]}
            >
              {calls}
            </Text>
          )}
        </View>
      </Pressable>
      <RoundButton
        icon="x"
        label={strings.removeRecent(entry.number)}
        onPress={collapse}
        color={theme.line}
        size={52}
        iconSize={16}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
    marginBottom: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  first: {
    borderTopLeftRadius: radii.card,
    borderTopRightRadius: radii.card,
  },
  last: {
    borderBottomLeftRadius: radii.card,
    borderBottomRightRadius: radii.card,
  },
  main: {
    flex: 1,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingStart: 16,
    paddingVertical: 10,
  },
  texts: {
    flex: 1,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
  },
  number: {
    flex: 1,
    ...latinFonts.bold,
    fontSize: 19,
    lineHeight: 25,
    fontVariant: ['tabular-nums'],
  },
  place: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 21,
  },
});
