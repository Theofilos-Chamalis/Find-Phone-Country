import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { flagOf } from '../lib/countries';
import type { HistoryEntry } from '../lib/history';
import { lookup } from '../lib/lookup';
import { fonts, useTheme } from '../theme';
import { Icon } from './Icon';

type Props = {
  entry: HistoryEntry;
  onOpen: (number: string) => void;
  onRemove: (number: string) => void;
};

const DAY = 86_400_000;

const whenSeen = (at: number): string => {
  const date = new Date(at);
  const today = new Date().setHours(0, 0, 0, 0);
  if (at >= today) {
    return date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  if (at >= today - DAY) {
    return 'Yesterday';
  }
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year:
      date.getFullYear() === new Date().getFullYear() ? undefined : 'numeric',
  });
};

export const HistoryRow = memo(({ entry, onOpen, onRemove }: Props) => {
  const theme = useTheme();
  const result = lookup(entry.number, undefined);
  const place = [result?.area, result?.country?.name]
    .filter(Boolean)
    .join(', ');
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityHint="Shows the details again"
        onPress={() => onOpen(entry.number)}
        style={({ pressed }) => [
          styles.main,
          pressed && { backgroundColor: theme.pressed },
        ]}
      >
        <Text style={styles.flag}>
          {result?.country ? flagOf(result.country.id) : '🌐'}
        </Text>
        <View style={styles.texts}>
          <View style={styles.top}>
            <Text
              numberOfLines={1}
              style={[styles.number, { color: theme.ink }]}
            >
              {result?.international ?? entry.number}
            </Text>
            <Text style={[styles.place, { color: theme.muted }]}>
              {whenSeen(entry.at)}
            </Text>
          </View>
          <Text
            numberOfLines={1}
            style={[styles.place, { color: theme.muted }]}
          >
            {[place, result?.carrier].filter(Boolean).join(' · ')}
          </Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remove ${entry.number} from recent`}
        onPress={() => onRemove(entry.number)}
        style={({ pressed }) => [
          styles.remove,
          pressed && { backgroundColor: theme.pressed },
        ]}
      >
        <Icon name="x" color={theme.muted} size={18} />
      </Pressable>
    </View>
  );
});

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
    paddingLeft: 16,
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
    fontFamily: fonts.bold,
    fontSize: 19,
    lineHeight: 25,
    fontVariant: ['tabular-nums'],
  },
  place: {
    fontFamily: fonts.medium,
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
