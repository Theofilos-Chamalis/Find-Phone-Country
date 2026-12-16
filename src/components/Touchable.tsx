import React, {useState} from 'react';
import {
  Animated,
  Pressable,
  useAnimatedValue,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import {spring} from '../lib/motion';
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
  const scale = useAnimatedValue(1);
  const [isPressed, setIsPressed] = useState(false);

  const press = (pressed: boolean) => {
    setIsPressed(pressed);
    spring(scale, pressed ? pressedScale : 1).start();
  };

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...props}
      onPressIn={() => press(true)}
      onPressOut={() => press(false)}
      style={[
        style,
        isPressed && {backgroundColor: pressedColor ?? theme.pressed},
        {transform: [{scale}]},
      ]}
    />
  );
};
