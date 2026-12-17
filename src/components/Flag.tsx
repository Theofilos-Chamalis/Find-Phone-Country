import React from 'react';
import {StyleSheet, Text} from 'react-native';

import {flagOf} from '../lib/countries';

type Props = {
  country: string | undefined;
  size: number;
};

export const Flag = ({country, size}: Props) => (
  <Text style={[styles.flag, {fontSize: size}]}>
    {country ? flagOf(country) : '🌐'}
  </Text>
);

const styles = StyleSheet.create({
  flag: {
    color: '#000',
    includeFontPadding: false,
  },
});
