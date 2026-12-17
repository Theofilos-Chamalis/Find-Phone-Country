import React, {type ReactNode} from 'react';
import {StyleSheet, Switch, Text, View} from 'react-native';

import {fonts, radii, useTheme} from '../theme';
import {Touchable} from './Touchable';

type Props = {
  title: string;
  body?: string;
  onPress: () => void;
};

type RowProps = Props & {
  isChecked?: boolean;
  children: ReactNode;
};

export const SettingRow = ({
  title,
  body,
  onPress,
  isChecked,
  children,
}: RowProps) => {
  const theme = useTheme();
  return (
    <Touchable
      accessibilityRole={isChecked === undefined ? 'button' : 'switch'}
      accessibilityState={{checked: isChecked}}
      pressedColor={theme.rule}
      pressedScale={0.98}
      onPress={onPress}
      style={[styles.row, {backgroundColor: theme.inset}]}
    >
      <View style={styles.texts}>
        <Text style={[styles.title, {color: theme.ink}]}>{title}</Text>
        {body && (
          <Text style={[styles.body, {color: theme.muted}]}>{body}</Text>
        )}
      </View>
      {children}
    </Touchable>
  );
};

export const SwitchRow = ({isOn, ...props}: Props & {isOn: boolean}) => {
  const theme = useTheme();
  return (
    <SettingRow {...props} isChecked={isOn}>
      <View
        pointerEvents="none"
        importantForAccessibility="no-hide-descendants"
      >
        <Switch
          value={isOn}
          thumbColor={theme.thumb}
          trackColor={{false: theme.line, true: theme.accent}}
        />
      </View>
    </SettingRow>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: radii.control,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 24,
  },
  body: {
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 23,
  },
});
