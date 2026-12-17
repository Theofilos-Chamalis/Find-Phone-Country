import React from 'react';
import {
  Animated,
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import {usePress} from '../hooks/usePress';
import {useTheme} from '../theme';

type Props = Omit<PressableProps, 'style' | 'onPressIn' | 'onPressOut'> & {
  pressedColor?: string;
  pressedScale?: number;
  style?: StyleProp<ViewStyle>;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Touchable = ({
  pressedColor,
  pressedScale = 0.95,
  style,
  ...props
}: Props) => {
  const theme = useTheme();
  const {isPressed, scaling, handlers} = usePress(pressedScale);
  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...props}
      {...handlers}
      style={[
        style,
        isPressed && {backgroundColor: pressedColor ?? theme.pressed},
        scaling,
      ]}
    />
  );
};
