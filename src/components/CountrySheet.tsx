import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { flagOf, listCountries } from '../lib/countries';
import { fonts, useTheme } from '../theme';
import { Sheet } from './Sheet';

type Props = {
  visible: boolean;
  selected: string | undefined;
  onSelect: (id: string) => void;
  onClose: () => void;
};

const ROW_HEIGHT = 56;

const fold = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const CountryList = ({
  selected,
  onSelect,
}: Pick<Props, 'selected' | 'onSelect'>) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const countries = useMemo(listCountries, []);
  const wanted = fold(query.trim()).replace(/^\+/, '');
  const matches = wanted
    ? countries
        .filter(
          ({ name, code }) =>
            fold(name).includes(wanted) || code.startsWith(wanted),
        )
        .sort(
          (a, b) =>
            Number(fold(b.name).startsWith(wanted)) -
            Number(fold(a.name).startsWith(wanted)),
        )
    : countries;
  return (
    <>
      <TextInput
        value={query}
        onChangeText={setQuery}
        accessibilityLabel="Search countries"
        placeholder="Country or code"
        placeholderTextColor={theme.muted}
        autoCorrect={false}
        cursorColor={theme.area}
        selectionColor={theme.area}
        style={[styles.search, { color: theme.ink, borderColor: theme.ink }]}
      />
      <FlatList
        data={matches}
        keyExtractor={({ id }) => id}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={14}
        contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: theme.muted }]}>
            No country matches “{query.trim()}”.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: item.id === selected }}
            onPress={() => onSelect(item.id)}
            style={({ pressed }) => [
              styles.row,
              (pressed || item.id === selected) && {
                backgroundColor: theme.pressed,
              },
            ]}
          >
            <Text style={styles.flag}>{flagOf(item.id)}</Text>
            <Text numberOfLines={1} style={[styles.name, { color: theme.ink }]}>
              {item.name}
            </Text>
            <Text style={[styles.code, { color: theme.muted }]}>
              +{item.code}
            </Text>
          </Pressable>
        )}
      />
    </>
  );
};

export const CountrySheet = ({
  visible,
  selected,
  onSelect,
  onClose,
}: Props) => (
  <Sheet title="Your country" visible={visible} onClose={onClose}>
    <CountryList selected={selected} onSelect={onSelect} />
  </Sheet>
);

const styles = StyleSheet.create({
  search: {
    marginHorizontal: 16,
    marginBottom: 8,
    minHeight: 52,
    borderBottomWidth: 2,
    paddingHorizontal: 0,
    fontFamily: fonts.medium,
    fontSize: 20,
  },
  row: {
    minHeight: ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  flag: {
    fontSize: 24,
    color: '#000',
  },
  name: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  code: {
    fontFamily: fonts.bold,
    fontSize: 18,
    fontVariant: ['tabular-nums'],
  },
  empty: {
    padding: 16,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
});
