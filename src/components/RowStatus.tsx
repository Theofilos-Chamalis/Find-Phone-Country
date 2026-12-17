import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {texts, useTheme} from '../theme';
import {RowEnd} from './RowEnd';

type Props = {
  label: string;
  tone: 'on' | 'off' | 'caution';
};

export const RowStatus = ({label, tone}: Props) => {
  const theme = useTheme();
  const [background, color] = {
    on: [theme.accent, theme.onAccent],
    off: [theme.neutral, theme.muted],
    caution: [theme.cautionSoft, theme.caution],
  }[tone];
  return (
    <View style={styles.status}>
      <View style={[styles.pill, {backgroundColor: background}]}>
        <Text style={[styles.label, {color}]}>{label}</Text>
      </View>
      <RowEnd icon="chevron_right" />
    </View>
  );
};

const styles = StyleSheet.create({
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 14,
  },
  label: {
    ...texts.caption,
  },
});
