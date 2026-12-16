import React from 'react';
import {StyleSheet, View} from 'react-native';

import {callColors, useTheme} from '../theme';
import {Flag} from './Flag';

export const CallSketch = () => {
  const theme = useTheme();
  return (
    <View
      importantForAccessibility="no-hide-descendants"
      style={[styles.phone, {borderColor: theme.ink}]}
    >
      <View style={[styles.caller, {backgroundColor: theme.line}]} />
      <View style={[styles.number, {backgroundColor: theme.line}]} />
      <View style={[styles.card, {backgroundColor: theme.accent}]}>
        <Flag country="GB" size={11} />
        <View style={styles.lines}>
          <View style={[styles.country, {backgroundColor: theme.onAccent}]} />
          <View style={[styles.area, {backgroundColor: theme.onAccent}]} />
        </View>
      </View>
      <View style={styles.buttons}>
        <View style={[styles.button, {backgroundColor: theme.danger}]} />
        <View style={[styles.button, styles.answer]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  phone: {
    width: 62,
    height: 108,
    paddingTop: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 11,
  },
  caller: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  number: {
    width: 26,
    height: 3,
    marginTop: 4,
    borderRadius: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    width: 66,
    marginTop: 8,
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 4,
  },
  lines: {
    gap: 3,
  },
  country: {
    width: 30,
    height: 4,
    borderRadius: 1,
  },
  area: {
    width: 20,
    height: 2,
    borderRadius: 1,
  },
  buttons: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 12,
  },
  button: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },
  answer: {
    backgroundColor: callColors.answer,
  },
});
