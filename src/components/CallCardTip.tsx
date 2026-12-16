import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {fonts, radii, useTheme} from '../theme';
import {Card} from './Card';
import {CallSketch} from './CallSketch';
import {RoundButton} from './RoundButton';
import {Touchable} from './Touchable';

type Props = {
  onOpen: () => void;
  onHide: () => void;
};

export const CallCardTip = ({onOpen, onHide}: Props) => {
  const theme = useTheme();
  return (
    <Card>
      <Touchable onPress={onOpen} pressedScale={0.98} style={styles.main}>
        <CallSketch />
        <View style={styles.texts}>
          <Text style={[styles.title, {color: theme.ink}]}>
            {strings.callCardTitle}
          </Text>
          <Text style={[styles.body, {color: theme.muted}]}>
            {strings.callCardTip}
          </Text>
          <Text style={[styles.action, {color: theme.accent}]}>
            {strings.turnOn}
          </Text>
        </View>
      </Touchable>
      <RoundButton
        icon="x"
        label={strings.hideTip}
        onPress={onHide}
        color={theme.muted}
        iconSize={18}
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
    paddingStart: 18,
    paddingEnd: 48,
    borderRadius: radii.card,
  },
  texts: {
    flex: 1,
  },
  title: {
    ...fonts.bold,
    fontSize: 18,
    lineHeight: 24,
  },
  body: {
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 22,
    marginTop: 2,
  },
  action: {
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 23,
    marginTop: 8,
  },
  hide: {
    position: 'absolute',
    top: 2,
    end: 2,
  },
});
