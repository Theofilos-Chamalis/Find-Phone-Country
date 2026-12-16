import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {fonts, useTheme} from '../theme';
import {Icon, type IconName} from './Icon';
import {Sheet} from './Sheet';
import {Touchable} from './Touchable';

type Props = {
  visible: boolean;
  icon: IconName;
  title: string;
  body: string;
  action: string;
  onConfirm: () => void;
  onClose: () => void;
};

type SheetButtonProps = {
  label: string;
  color: string;
  background: string;
  pressedColor: string;
  onPress: () => void;
};

const SheetButton = ({
  label,
  color,
  background,
  pressedColor,
  onPress,
}: SheetButtonProps) => (
  <Touchable
    onPress={onPress}
    pressedColor={pressedColor}
    style={[styles.button, {backgroundColor: background}]}
  >
    <Text style={[styles.label, {color}]}>{label}</Text>
  </Touchable>
);

export const ConfirmSheet = ({
  visible,
  icon,
  title,
  body,
  action,
  onConfirm,
  onClose,
}: Props) => {
  const theme = useTheme();
  return (
    <Sheet visible={visible} onClose={onClose}>
      <View style={styles.content}>
        <View style={[styles.badge, {backgroundColor: theme.dangerBadge}]}>
          <Icon name={icon} color={theme.area} size={26} />
        </View>
        <Text
          accessibilityRole="header"
          style={[styles.title, {color: theme.ink}]}
        >
          {title}
        </Text>
        <Text style={[styles.body, {color: theme.muted}]}>{body}</Text>
        <View style={styles.buttons}>
          <SheetButton
            label={strings.cancel}
            color={theme.ink}
            background={theme.card}
            pressedColor={theme.pressed}
            onPress={onClose}
          />
          <SheetButton
            label={action}
            color={theme.onDanger}
            background={theme.danger}
            pressedColor={theme.dangerPressed}
            onPress={() => {
              onConfirm();
              onClose();
            }}
          />
        </View>
      </View>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    ...fonts.bold,
    fontSize: 23,
    lineHeight: 30,
    textAlign: 'center',
  },
  body: {
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: 4,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
  button: {
    flex: 1,
    minHeight: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  label: {
    ...fonts.bold,
    fontSize: 17,
    textAlign: 'center',
  },
});
