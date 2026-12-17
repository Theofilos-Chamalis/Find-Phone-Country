import React, {type ComponentProps, type ReactNode} from 'react';
import {Animated, StyleSheet} from 'react-native';

import {radii, useTheme} from '../theme';

type Props = {
  style?: ComponentProps<typeof Animated.View>['style'];
  children: ReactNode;
};

export const Card = ({style, children}: Props) => {
  const theme = useTheme();
  return (
    <Animated.View
      style={[
        styles.card,
        {backgroundColor: theme.card, boxShadow: theme.shadow},
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
  },
});
