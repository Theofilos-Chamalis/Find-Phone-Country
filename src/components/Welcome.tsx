import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {fonts, useTheme} from '../theme';
import {Appear} from './Appear';
import {Icon} from './Icon';

const MAX_FONT_SCALE = 1.3;

export const Welcome = () => {
  const theme = useTheme();
  const color = theme.onHeader;
  return (
    <View style={styles.welcome}>
      <Appear>
        <Text
          accessibilityRole="header"
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.6}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          style={[styles.title, {color}]}
        >
          {strings.welcome}
        </Text>
      </Appear>
      <Appear delay={70}>
        <Text
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          style={[styles.body, {color}]}
        >
          {strings.welcomeBody}
        </Text>
      </Appear>
      <Appear
        delay={140}
        style={[styles.badge, {backgroundColor: theme.headerButton}]}
      >
        <Icon name="wifi_off" color={color} size={16} />
        <Text
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          style={[styles.badgeLabel, {color}]}
        >
          {strings.worksOffline}
        </Text>
      </Appear>
    </View>
  );
};

const styles = StyleSheet.create({
  welcome: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 50,
  },
  title: {
    ...fonts.bold,
    fontSize: 38,
    lineHeight: 46,
    textAlign: 'center',
  },
  body: {
    ...fonts.medium,
    fontSize: 18,
    lineHeight: 25,
    textAlign: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 14,
    paddingStart: 11,
    paddingEnd: 14,
    paddingVertical: 5,
    borderRadius: 16,
  },
  badgeLabel: {
    ...fonts.bold,
    fontSize: 15,
    lineHeight: 21,
  },
});
