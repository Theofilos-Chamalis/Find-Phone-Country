import React from 'react';
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import {useTheme} from '../theme';

type Props = Omit<PressableProps, 'style'> & {
  pressedColor?: string;
  style?: StyleProp<ViewStyle>;
};

export const Touchable = ({pressedColor, style, ...props}: Props) => {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      style={({pressed}) => [
        style,
        pressed && {backgroundColor: pressedColor ?? theme.pressed},
      ]}
    />
  );
};
