import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {edges, radii, texts, useTheme} from '../theme';
import {Touchable} from './Touchable';

export const RecentHeader = ({onClear}: {onClear: () => void}) => {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <Text
        accessibilityRole="header"
        style={[styles.title, {color: theme.ink}]}
      >
        {strings.recent}
      </Text>
      <Touchable
        accessibilityLabel={strings.clearRecent}
        onPress={onClear}
        style={styles.clear}
      >
        <Text style={[styles.clearLabel, {color: theme.accent}]}>
          {strings.clear}
        </Text>
      </Touchable>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingStart: edges.text,
    paddingEnd: 8,
    paddingTop: 10,
  },
  title: {
    ...texts.heading,
  },
  clear: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: radii.control,
  },
  clearLabel: {
    ...texts.label,
  },
});
