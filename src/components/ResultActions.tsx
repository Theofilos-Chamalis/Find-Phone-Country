import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import type {LinkAction} from '../lib/links';
import {fonts, useTheme} from '../theme';
import {Icon, type IconName} from './Icon';

type Props = {
  copied: boolean;
  onCopy: () => void;
  onOpen: (action: LinkAction) => void;
};

type ActionButtonProps = {
  icon: IconName;
  label: string;
  hint: string;
  onPress: () => void;
};

const ActionButton = ({icon, label, hint, onPress}: ActionButtonProps) => {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={hint}
      onPress={onPress}
      style={styles.action}
    >
      {({pressed}) => (
        <>
          <View
            style={[
              styles.tile,
              {backgroundColor: pressed ? theme.softPressed : theme.soft},
            ]}
          >
            <Icon name={icon} color={theme.accent} />
          </View>
          <Text
            maxFontSizeMultiplier={1.4}
            style={[styles.label, {color: theme.ink}]}
          >
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
};

export const ResultActions = ({copied, onCopy, onOpen}: Props) => {
  return (
    <View style={styles.row}>
      <ActionButton
        icon="phone"
        label={strings.call}
        hint={strings.callHint}
        onPress={() => onOpen('call')}
      />
      <ActionButton
        icon="message_square"
        label={strings.message}
        hint={strings.messageHint}
        onPress={() => onOpen('message')}
      />
      <ActionButton
        icon={copied ? 'check' : 'copy'}
        label={copied ? strings.copied : strings.copy}
        hint={strings.copyHint}
        onPress={onCopy}
      />
      <ActionButton
        icon="search"
        label={strings.search}
        hint={strings.searchHint}
        onPress={() => onOpen('search')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginTop: 16,
  },
  action: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  tile: {
    width: 54,
    height: 54,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...fonts.bold,
    fontSize: 15,
    textAlign: 'center',
  },
});
