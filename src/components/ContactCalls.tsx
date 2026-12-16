import React from 'react';
import {StyleSheet, Switch, Text, View} from 'react-native';

import {
  useContactCalls,
  type ContactCallsStatus,
} from '../hooks/useContactCalls';
import {strings} from '../i18n';
import {fonts, radii, useTheme} from '../theme';
import {Touchable} from './Touchable';

const BODIES: Record<ContactCallsStatus, string> = {
  off: strings.contactCallsOff,
  blocked: strings.contactCallsBlocked,
  on: strings.contactCallsOn,
};

export const ContactCalls = () => {
  const theme = useTheme();
  const {status, change} = useContactCalls();
  const isOn = status === 'on';
  return (
    <Touchable
      accessibilityRole="switch"
      accessibilityState={{checked: isOn}}
      pressedColor={theme.rule}
      pressedScale={0.98}
      onPress={change}
      style={[styles.row, {backgroundColor: theme.inset}]}
    >
      <View style={styles.texts}>
        <Text style={[styles.title, {color: theme.ink}]}>
          {strings.contactCalls}
        </Text>
        <Text style={[styles.body, {color: theme.muted}]}>
          {BODIES[status]}
        </Text>
      </View>
      <View
        pointerEvents="none"
        importantForAccessibility="no-hide-descendants"
      >
        <Switch
          value={isOn}
          thumbColor={theme.thumb}
          trackColor={{false: theme.line, true: theme.accent}}
        />
      </View>
    </Touchable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: radii.control,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 24,
  },
  body: {
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 23,
  },
});
