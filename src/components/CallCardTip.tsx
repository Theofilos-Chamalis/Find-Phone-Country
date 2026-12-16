import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {fonts, useTheme} from '../theme';
import {Badge} from './Badge';
import {RoundButton} from './RoundButton';
import {Touchable} from './Touchable';

type Props = {
  onOpen: () => void;
  onHide: () => void;
};

export const CallCardTip = ({onOpen, onHide}: Props) => {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.card,
        {backgroundColor: theme.card, borderColor: theme.rule},
      ]}
    >
      <Touchable onPress={onOpen} style={styles.main}>
        <Badge icon="phone_incoming" />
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
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
  },
  main: {
    flexDirection: 'row',
    gap: 14,
    padding: 16,
    paddingEnd: 48,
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
