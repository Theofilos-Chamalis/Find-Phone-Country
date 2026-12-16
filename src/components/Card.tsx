import React, {type ReactNode} from 'react';
import {StyleSheet, View, type StyleProp, type ViewStyle} from 'react-native';

import {radii, useTheme} from '../theme';

type Props = {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

export const Card = ({style, children}: Props) => {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.card,
        {backgroundColor: theme.card, boxShadow: theme.shadow},
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
  },
});
