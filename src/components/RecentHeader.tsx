import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {fonts, useTheme} from '../theme';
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
    paddingStart: 16,
    paddingEnd: 4,
    paddingTop: 8,
  },
  title: {
    ...fonts.bold,
    fontSize: 20,
  },
  clear: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  clearLabel: {
    ...fonts.bold,
    fontSize: 16,
  },
});
