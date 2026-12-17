import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';

import {strings} from '../i18n';
import type {ChatApp} from '../lib/chatApps';
import {edges} from '../theme';
import {Icon} from './Icon';
import {Row, RowGroup} from './Row';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  apps: ChatApp[];
  onChoose: (app: ChatApp) => void;
  onClose: () => void;
};

export const ChatSheet = ({visible, apps, onChoose, onClose}: Props) => (
  <Sheet title={strings.chatWith} visible={visible} onClose={onClose}>
    <ScrollView contentContainerStyle={styles.apps}>
      <RowGroup>
        {apps.map(app => (
          <Row
            key={app.id}
            leading={
              <View style={[styles.circle, {backgroundColor: app.color}]}>
                <Icon name="message_circle" color="#FFFFFF" />
              </View>
            }
            title={app.name}
            body={
              app.needsPaste ? strings.pasteInApp(app.name) : strings.opensChat
            }
            onPress={() => onChoose(app)}
          />
        ))}
      </RowGroup>
    </ScrollView>
  </Sheet>
);

const styles = StyleSheet.create({
  apps: {
    paddingHorizontal: edges.box,
  },
  circle: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },
});
