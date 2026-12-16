import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {fonts, useTheme} from '../theme';
import {Badge} from './Badge';
import type {IconName} from './Icon';

export type Fact = {
  icon: IconName;
  title: string;
  body: string;
};

export const Facts = ({facts}: {facts: Fact[]}) => {
  const theme = useTheme();
  return (
    <View style={[styles.card, {backgroundColor: theme.sheetCard}]}>
      {facts.map(({icon, title, body}) => (
        <View key={icon} style={styles.fact}>
          <Badge icon={icon} />
          <View style={styles.texts}>
            <Text style={[styles.title, {color: theme.ink}]}>{title}</Text>
            <Text style={[styles.body, {color: theme.muted}]}>{body}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    paddingVertical: 4,
  },
  fact: {
    flexDirection: 'row',
    gap: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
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
  },
});
