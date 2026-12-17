import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import type {ChatApp} from '../lib/chatApps';
import {fonts, radii, useTheme} from '../theme';
import {Icon} from './Icon';
import {Sheet} from './Sheet';
import {Touchable} from './Touchable';

type Props = {
  visible: boolean;
  apps: ChatApp[];
  onChoose: (app: ChatApp) => void;
  onClose: () => void;
};

export const ChatSheet = ({visible, apps, onChoose, onClose}: Props) => {
  const theme = useTheme();
  return (
    <Sheet title={strings.chatWith} visible={visible} onClose={onClose}>
      <ScrollView contentContainerStyle={styles.apps}>
        {apps.map(app => (
          <Touchable
            key={app.id}
            pressedScale={0.98}
            onPress={() => onChoose(app)}
            style={styles.app}
          >
            <View style={[styles.circle, {backgroundColor: app.color}]}>
              <Icon name="message_circle" color="#FFFFFF" />
            </View>
            <View style={styles.texts}>
              <Text style={[styles.name, {color: theme.ink}]}>{app.name}</Text>
              <Text style={[styles.body, {color: theme.muted}]}>
                {app.needsPaste
                  ? strings.pasteInApp(app.name)
                  : strings.opensChat}
              </Text>
            </View>
          </Touchable>
        ))}
      </ScrollView>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  apps: {
    paddingHorizontal: 8,
  },
  app: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: radii.control,
  },
  circle: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 23,
  },
  texts: {
    flex: 1,
  },
  name: {
    ...fonts.bold,
    fontSize: 18,
    lineHeight: 24,
  },
  body: {
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 22,
  },
});
