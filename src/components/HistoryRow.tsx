import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {language, leftToRight, strings} from '../i18n';
import {flagOf} from '../lib/countries';
import type {HistoryEntry} from '../lib/history';
import {whenSeen} from '../lib/localTime';
import {lookup} from '../lib/lookup';
import {latinFonts, fonts, useTheme} from '../theme';
import {Icon} from './Icon';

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
      <Pressable
        accessibilityRole="button"
        accessibilityHint={strings.showsDetails}
        onPress={() => onOpen(entry.number)}
        style={({pressed}) => [
          styles.main,
          pressed && {backgroundColor: theme.pressed},
        ]}
      >
        <Text style={styles.flag}>
          {result?.country ? flagOf(result.country.id) : '🌐'}
        </Text>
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
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={strings.removeRecent(entry.number)}
        onPress={() => onRemove(entry.number)}
        style={({pressed}) => [
          styles.remove,
          pressed && {backgroundColor: theme.pressed},
        ]}
      >
        <Icon name="x" color={theme.muted} size={18} />
      </Pressable>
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
  flag: {
    fontSize: 26,
    color: '#000',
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
  remove: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
