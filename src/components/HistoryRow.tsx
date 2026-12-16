import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {language, leftToRight, strings} from '../i18n';
import type {HistoryEntry} from '../lib/history';
import {whenSeen} from '../lib/localTime';
import {lookup} from '../lib/lookup';
import {latinFonts, fonts, useTheme} from '../theme';
import {Flag} from './Flag';
import {RoundButton} from './RoundButton';
import {Touchable} from './Touchable';

type Props = {
  entry: HistoryEntry;
  onOpen: (number: string) => void;
  onRemove: (number: string) => void;
};

const MAX_FONT_SCALE = 1.15;

export const HistoryRow = ({entry, onOpen, onRemove}: Props) => {
  const theme = useTheme();
  const result = lookup(entry.number, undefined);
  const place = [result?.area, result?.country?.name]
    .filter(Boolean)
    .join(language === 'ar' ? '، ' : ', ');
  return (
    <View style={styles.row}>
      <Touchable
        accessibilityHint={strings.showsDetails}
        onPress={() => onOpen(entry.number)}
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
            {[place, result?.carrier].filter(Boolean).join(' · ')}
          </Text>
        </View>
      </Touchable>
      <RoundButton
        icon="x"
        label={strings.removeRecent(entry.number)}
        onPress={() => onRemove(entry.number)}
        color={theme.muted}
        size={52}
        iconSize={18}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  main: {
    flex: 1,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingStart: 16,
    paddingVertical: 8,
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
