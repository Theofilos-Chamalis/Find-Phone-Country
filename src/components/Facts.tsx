import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {fonts, useTheme} from '../theme';

export type Fact = {
  title?: string;
  body: string;
};

export const Facts = ({facts}: {facts: Fact[]}) => {
  const theme = useTheme();
  return (
    <View style={styles.facts}>
      {facts.map(({title, body}) => (
        <View key={body}>
          {title && (
            <Text style={[styles.title, {color: theme.ink}]}>{title}</Text>
          )}
          <Text style={[styles.body, {color: title ? theme.muted : theme.ink}]}>
            {body}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  facts: {
    gap: 14,
    paddingHorizontal: 4,
    paddingVertical: 6,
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
