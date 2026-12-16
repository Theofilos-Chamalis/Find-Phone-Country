import React from 'react';
import {StyleSheet, View} from 'react-native';

import {useTheme} from '../theme';
import {Icon, type IconName} from './Icon';

export const Badge = ({icon}: {icon: IconName}) => {
  const theme = useTheme();
  return (
    <View style={[styles.badge, {backgroundColor: theme.soft}]}>
      <Icon name={icon} color={theme.accent} size={20} />
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
