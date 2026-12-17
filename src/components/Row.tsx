import React, {useState, type ReactNode} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {radii, texts, useTheme} from '../theme';
import {Icon, type IconName} from './Icon';
import {Toggle} from './Toggle';

type Props = {
  leading: ReactNode;
  title: string;
  body?: string;
  bodyLines?: number;
  role?: 'button' | 'link' | 'switch';
  isChecked?: boolean;
  onPress?: () => void;
  children?: ReactNode;
};

type SwitchProps = Pick<Props, 'leading' | 'title' | 'body' | 'onPress'> & {
  isOn: boolean;
};

type GroupProps = {
  title?: string;
  children: ReactNode;
};

export const RowIcon = ({name}: {name: IconName}) => (
  <Icon name={name} color={useTheme().accent} />
);

export const Row = ({
  leading,
  title,
  body,
  bodyLines,
  role = 'button',
  isChecked,
  onPress,
  children,
}: Props) => {
  const theme = useTheme();
  const [isPressed, setIsPressed] = useState(false);
  return (
    <Pressable
      accessible={onPress !== undefined}
      accessibilityRole={role}
      accessibilityState={{checked: isChecked}}
      disabled={!onPress}
      onPress={onPress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      style={[
        styles.row,
        {backgroundColor: isPressed ? theme.rule : theme.inset},
      ]}
    >
      <View style={styles.leading}>{leading}</View>
      <View style={styles.texts}>
        <Text style={[texts.label, {color: theme.ink}]}>{title}</Text>
        {body && (
          <Text
            numberOfLines={bodyLines}
            style={[texts.body, {color: theme.muted}]}
          >
            {body}
          </Text>
        )}
      </View>
      {children}
    </Pressable>
  );
};

export const SwitchRow = ({isOn, ...props}: SwitchProps) => (
  <Row {...props} role="switch" isChecked={isOn}>
    <Toggle isOn={isOn} />
  </Row>
);

export const RowGroup = ({title, children}: GroupProps) => {
  const theme = useTheme();
  return (
    <View>
      {title && (
        <Text
          accessibilityRole="header"
          style={[texts.caption, styles.title, {color: theme.muted}]}
        >
          {title}
        </Text>
      )}
      <View style={styles.rows}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    paddingHorizontal: 4,
    paddingTop: 4,
    paddingBottom: 8,
  },
  rows: {
    gap: 2,
    borderRadius: radii.control,
    overflow: 'hidden',
  },
  row: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  leading: {
    minWidth: 26,
    alignItems: 'center',
  },
  texts: {
    flex: 1,
  },
});
