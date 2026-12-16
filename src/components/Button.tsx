import React from 'react';
import {StyleSheet, Text} from 'react-native';

import {fonts, radii, useTheme} from '../theme';
import {Touchable} from './Touchable';

type Kind = 'primary' | 'plain' | 'danger';

type Props = {
  label: string;
  onPress: () => void;
  kind?: Kind;
};

export const Button = ({label, onPress, kind = 'primary'}: Props) => {
  const theme = useTheme();
  const [background, pressed, color] = {
    primary: [theme.accent, theme.accentPressed, theme.onAccent],
    plain: [theme.inset, theme.rule, theme.ink],
    danger: [theme.danger, theme.dangerPressed, theme.onDanger],
  }[kind];
  return (
    <Touchable
      onPress={onPress}
      pressedColor={pressed}
      style={[styles.button, {backgroundColor: background}]}
    >
      <Text style={[styles.label, {color}]}>{label}</Text>
    </Touchable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 54,
    borderRadius: radii.control,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  label: {
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 23,
    textAlign: 'center',
  },
});
