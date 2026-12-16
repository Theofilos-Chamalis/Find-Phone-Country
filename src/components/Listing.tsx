import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {fonts, useTheme} from '../theme';

const LEADER = ' .'.repeat(120);

type Props = {
  label: string;
  value: string;
  note?: string;
};

export const Listing = ({label, value, note}: Props) => {
  const theme = useTheme();
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}. ${note ?? ''}`}
      style={styles.row}
    >
      <View style={styles.line}>
        <Text style={[styles.label, {color: theme.muted}]}>{label}</Text>
        <Text
          numberOfLines={1}
          ellipsizeMode="clip"
          importantForAccessibility="no"
          style={[styles.leader, {color: theme.leader}]}
        >
          {LEADER}
        </Text>
        <Text style={[styles.value, {color: theme.ink}]}>{value}</Text>
      </View>
      {note && <Text style={[styles.note, {color: theme.muted}]}>{note}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    paddingVertical: 7,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 18,
    lineHeight: 24,
  },
  leader: {
    flex: 1,
    minWidth: 20,
    fontFamily: fonts.medium,
    fontSize: 18,
    lineHeight: 24,
    marginRight: 6,
  },
  value: {
    flexShrink: 1,
    maxWidth: '68%',
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'right',
  },
  note: {
    fontFamily: fonts.medium,
    fontSize: 15,
    lineHeight: 20,
    textAlign: 'right',
  },
});
