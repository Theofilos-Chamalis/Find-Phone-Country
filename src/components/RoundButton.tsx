import React from 'react';
import {StyleSheet, type StyleProp, type ViewStyle} from 'react-native';

import {Icon, type IconName} from './Icon';
import {Touchable} from './Touchable';

type Props = {
  icon: IconName;
  label: string;
  onPress: () => void;
  color: string;
  pressedColor?: string;
  size?: number;
  iconSize?: number;
  style?: StyleProp<ViewStyle>;
};

const SMALLEST_TARGET = 48;

export const RoundButton = ({
  icon,
  label,
  onPress,
  color,
  pressedColor,
  size = SMALLEST_TARGET,
  iconSize,
  style,
}: Props) => (
  <Touchable
    accessibilityLabel={label}
    onPress={onPress}
    hitSlop={Math.max(0, (SMALLEST_TARGET - size) / 2)}
    pressedColor={pressedColor}
    style={[
      styles.button,
      {width: size, height: size, borderRadius: size / 2},
      style,
    ]}
  >
    <Icon name={icon} color={color} size={iconSize} />
  </Touchable>
);

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
