import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { version } from '../../package.json';
import { fonts, useTheme } from '../theme';
import { Sheet } from './Sheet';

type Props = {
  visible: boolean;
  onClose: () => void;
};

const PARAGRAPHS = [
  'Every lookup happens on this phone. The app has no internet permission, so your numbers never leave it.',
  'Country, area, carrier and time zone come from Google’s open libphonenumber data. The carrier is the one the number was first given to; people can keep their number when they switch.',
  'You can also select a number in any other app and choose “Find phone country” from the menu.',
];

const LINKS = [
  {
    label: 'View the source code',
    url: 'https://github.com/Theofilos-Chamalis/Find-Phone-Country',
  },
  {
    label: 'Write to the developer',
    url: 'mailto:theofxam@gmail.com?subject=Find%20Phone%20Country',
  },
];

export const AboutSheet = ({ visible, onClose }: Props) => {
  const theme = useTheme();
  return (
    <Sheet title="About" visible={visible} onClose={onClose}>
      <ScrollView contentContainerStyle={styles.content}>
        {PARAGRAPHS.map(text => (
          <Text key={text} style={[styles.text, { color: theme.ink }]}>
            {text}
          </Text>
        ))}
        {LINKS.map(({ label, url }) => (
          <Pressable
            key={url}
            accessibilityRole="link"
            onPress={() => Linking.openURL(url).catch(() => undefined)}
            style={({ pressed }) => [
              styles.link,
              pressed && { backgroundColor: theme.pressed },
            ]}
          >
            <Text style={[styles.linkText, { color: theme.area }]}>
              {label}
            </Text>
          </Pressable>
        ))}
        <Text style={[styles.version, { color: theme.muted }]}>
          Version {version}, by Theofilos Chamalis
        </Text>
      </ScrollView>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  text: {
    fontFamily: fonts.medium,
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 14,
  },
  link: {
    minHeight: 48,
    justifyContent: 'center',
    borderRadius: 8,
  },
  linkText: {
    fontFamily: fonts.bold,
    fontSize: 18,
    textDecorationLine: 'underline',
  },
  version: {
    fontFamily: fonts.medium,
    fontSize: 16,
    marginTop: 14,
  },
});
