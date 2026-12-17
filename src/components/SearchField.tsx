import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';

import {edges, fonts, radii, texts, useTheme} from '../theme';
import {Icon} from './Icon';

type Props = {
  value: string;
  onChange: (text: string) => void;
  label: string;
  placeholder: string;
};

export const SearchField = ({value, onChange, label, placeholder}: Props) => {
  const theme = useTheme();
  return (
    <View style={[styles.search, {backgroundColor: theme.inset}]}>
      <Icon name="search" color={theme.muted} size={20} />
      <TextInput
        value={value}
        onChangeText={onChange}
        accessibilityLabel={label}
        placeholder={placeholder}
        placeholderTextColor={theme.muted}
        autoCorrect={false}
        cursorColor={theme.accent}
        selectionColor={theme.accent}
        style={[styles.input, {color: theme.ink}]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: edges.box,
    marginBottom: 8,
    paddingHorizontal: 16,
    borderRadius: radii.control,
  },
  input: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: 0,
    includeFontPadding: false,
    ...fonts.medium,
    fontSize: texts.item.fontSize,
  },
});
