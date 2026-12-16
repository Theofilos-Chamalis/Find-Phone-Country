import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import type {Warning} from '../lib/warnings';
import {WARNING_TEXTS} from '../lib/warningTexts';
import {fonts, radii, useTheme} from '../theme';
import {Icon} from './Icon';

export const WarningNote = ({warning}: {warning: Warning}) => {
  const theme = useTheme();
  const {title, body} = WARNING_TEXTS[warning];
  return (
    <View style={[styles.note, {backgroundColor: theme.cautionSoft}]}>
      <Icon name="triangle_alert" color={theme.caution} />
      <View style={styles.texts}>
        <Text style={[styles.title, {color: theme.caution}]}>{title}</Text>
        <Text style={[styles.body, {color: theme.caution}]}>{body}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  note: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 2,
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radii.control,
  },
  texts: {
    flex: 1,
  },
  title: {
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  body: {
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 22,
  },
});
