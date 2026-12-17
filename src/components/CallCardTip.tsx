import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {usePress} from '../hooks/usePress';
import {strings} from '../i18n';
import {texts, useTheme} from '../theme';
import {Card} from './Card';
import {CallSketch} from './CallSketch';
import {RoundButton} from './RoundButton';

type Props = {
  isBlocked: boolean;
  onOpen: () => void;
  onHide: () => void;
};

const OFFER = {
  title: strings.callCardTitle,
  body: strings.callCardTip,
  action: strings.turnOn,
};

const MISSING_PERMISSION = {
  title: strings.callCardBlocked,
  body: strings.callCardBlockedBody,
  action: strings.allow,
};

export const CallCardTip = ({isBlocked, onOpen, onHide}: Props) => {
  const theme = useTheme();
  const {isPressed, scaling, handlers} = usePress(0.98);
  const {title, body, action} = isBlocked ? MISSING_PERMISSION : OFFER;
  return (
    <Card style={[isPressed && {backgroundColor: theme.pressed}, scaling]}>
      <Pressable
        accessibilityRole="button"
        onPress={onOpen}
        {...handlers}
        style={styles.main}
      >
        <CallSketch />
        <View style={styles.texts}>
          <Text style={[styles.title, {color: theme.ink}]}>{title}</Text>
          <Text style={[styles.body, {color: theme.muted}]}>{body}</Text>
          <Text style={[styles.action, {color: theme.accent}]}>{action}</Text>
        </View>
      </Pressable>
      <RoundButton
        icon="x"
        label={strings.hideTip}
        onPress={onHide}
        color={theme.line}
        iconSize={16}
        style={styles.hide}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    paddingVertical: 16,
    paddingStart: 16,
    paddingEnd: 48,
  },
  texts: {
    flex: 1,
  },
  title: {
    ...texts.label,
  },
  body: {
    ...texts.body,
    marginTop: 2,
  },
  action: {
    ...texts.label,
    marginTop: 8,
  },
  hide: {
    position: 'absolute',
    top: 2,
    end: 2,
  },
});
