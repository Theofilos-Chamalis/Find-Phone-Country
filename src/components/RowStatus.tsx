import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {fonts, useTheme} from '../theme';
import {Icon} from './Icon';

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
      <Icon mirrors name="chevron_right" color={theme.line} size={20} />
    </View>
  );
};

const styles = StyleSheet.create({
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginEnd: -4,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 14,
  },
  label: {
    ...fonts.bold,
    fontSize: 15,
    lineHeight: 21,
  },
});
