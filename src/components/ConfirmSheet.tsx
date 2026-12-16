import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {fonts, useTheme} from '../theme';
import {Button} from './Button';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  title: string;
  body: string;
  action: string;
  onConfirm: () => void;
  onClose: () => void;
};

export const ConfirmSheet = ({
  visible,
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
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  title: {
    ...fonts.bold,
    fontSize: 23,
    lineHeight: 30,
  },
  body: {
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 24,
    marginTop: 4,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },
});
