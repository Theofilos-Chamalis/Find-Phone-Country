import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import type {LinkAction} from '../lib/links';
import {fonts, useTheme} from '../theme';
import {Icon, type IconName} from './Icon';
import {Touchable} from './Touchable';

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
    <Touchable accessibilityHint={hint} onPress={onPress} style={styles.action}>
      <Icon name={icon} color={theme.ink} />
      <Text
        maxFontSizeMultiplier={1.4}
        style={[styles.label, {color: theme.ink}]}
      >
        {label}
      </Text>
    </Touchable>
  );
};

export const ResultActions = ({copied, onCopy, onOpen}: Props) => {
  const theme = useTheme();
  return (
    <View style={[styles.row, {borderColor: theme.rule}]}>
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
    marginTop: 12,
    paddingVertical: 4,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  action: {
    flex: 1,
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 8,
  },
  label: {
    ...fonts.bold,
    fontSize: 15,
    textAlign: 'center',
  },
});
