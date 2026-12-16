import React, { type ReactNode } from 'react';
import {
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fonts, useTheme } from '../theme';
import { Icon } from './Icon';

type Props = {
  title: string;
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
};

export const Sheet = ({ title, visible, onClose, children }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      animationType="slide"
      statusBarTranslucent
      navigationBarTranslucent
    >
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
      <View
        style={[
          styles.page,
          { backgroundColor: theme.page, paddingTop: insets.top + 8 },
        ]}
      >
        <View style={styles.header}>
          <Text
            accessibilityRole="header"
            style={[styles.title, { color: theme.ink }]}
          >
            {title}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            onPress={onClose}
            style={({ pressed }) => [
              styles.close,
              pressed && { backgroundColor: theme.pressed },
            ]}
          >
            <Icon name="x" color={theme.ink} />
          </Pressable>
        </View>
        {children}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingRight: 4,
  },
  title: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 26,
  },
  close: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
