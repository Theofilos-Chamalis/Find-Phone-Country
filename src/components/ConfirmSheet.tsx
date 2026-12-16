import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {fonts, useTheme} from '../theme';
import {Button} from './Button';
import {Icon, type IconName} from './Icon';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  icon: IconName;
  title: string;
  body: string;
  action: string;
  onConfirm: () => void;
  onClose: () => void;
};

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
        <View style={[styles.badge, {backgroundColor: theme.dangerSoft}]}>
          <Icon name={icon} color={theme.dangerInk} size={26} />
        </View>
        <Text
          accessibilityRole="header"
          style={[styles.title, {color: theme.ink}]}
        >
          {title}
        </Text>
        <Text style={[styles.body, {color: theme.muted}]}>{body}</Text>
        <View style={styles.buttons}>
          <Button kind="plain" label={strings.cancel} onPress={onClose} />
          <Button
            kind="danger"
            label={action}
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
});
