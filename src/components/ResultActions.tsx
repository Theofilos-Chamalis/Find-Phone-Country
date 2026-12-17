import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import type {LinkAction} from '../lib/links';
import {fonts, radii, useTheme} from '../theme';
import {Appear} from './Appear';
import {Icon, type IconName} from './Icon';
import {Touchable} from './Touchable';

type Props = {
  copied: boolean;
  onChat?: () => void;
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
      <View style={[styles.circle, {backgroundColor: theme.soft}]}>
        <Appear key={icon} kind="pop">
          <Icon name={icon} color={theme.accent} />
        </Appear>
      </View>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
        maxFontSizeMultiplier={1.4}
        style={[styles.label, {color: theme.ink}]}
      >
        {label}
      </Text>
    </Touchable>
  );
};

export const ResultActions = ({copied, onChat, onCopy, onOpen}: Props) => {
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
      {onChat && (
        <ActionButton
          icon="message_circle"
          label={strings.chat}
          hint={strings.chatHint}
          onPress={onChat}
        />
      )}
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
    marginTop: 14,
    paddingHorizontal: 8,
  },
  action: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    borderRadius: radii.control,
  },
  circle: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 27,
  },
  label: {
    ...fonts.medium,
    fontSize: 15,
    textAlign: 'center',
  },
});
