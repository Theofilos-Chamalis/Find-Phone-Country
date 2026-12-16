import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {fonts, useTheme} from '../theme';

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
    gap: 16,
    marginTop: -1,
    paddingVertical: 11,
    borderTopWidth: 1,
  },
  label: {
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 24,
  },
  values: {
    flex: 1,
  },
  value: {
    ...fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'right',
  },
  note: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 20,
    textAlign: 'right',
  },
});
