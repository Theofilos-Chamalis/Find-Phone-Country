import React from 'react';
import {View} from 'react-native';

import {useTheme} from '../theme';
import {Icon} from './Icon';

const INSETS = {
  chevron_right: 7,
  arrow_up_right: 5,
};

export const RowEnd = ({icon}: {icon: keyof typeof INSETS}) => (
  <View style={{marginEnd: -INSETS[icon]}}>
    <Icon mirrors name={icon} color={useTheme().line} size={20} />
  </View>
);
