import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {texts, useTheme} from '../theme';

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
      style={[styles.row, {borderColor: theme.rule}]}
    >
      <Text style={[styles.label, {color: theme.muted}]}>{label}</Text>
      <View style={styles.values}>
        <Text style={[styles.value, {color: theme.ink}]}>{value}</Text>
        {note && (
          <Text style={[styles.note, {color: theme.muted}]}>{note}</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 16,
    marginTop: -1,
    paddingVertical: 11,
    borderTopWidth: 1,
  },
  label: {
    ...texts.item,
  },
  values: {
    flex: 1,
  },
  value: {
    ...texts.label,
    textAlign: 'right',
  },
  note: {
    ...texts.note,
    textAlign: 'right',
  },
});
