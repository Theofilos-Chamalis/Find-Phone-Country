import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, TextInput, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {leftToRight, strings} from '../i18n';
import {englishName, listCountries} from '../lib/countries';
import {latinFonts, fonts, radii, useTheme} from '../theme';
import {Flag} from './Flag';
import {Icon} from './Icon';
import {KeyboardBacking} from './KeyboardBacking';
import {Sheet} from './Sheet';
import {Touchable} from './Touchable';

type Props = {
  visible: boolean;
  selected: string | undefined;
  onSelect: (id: string) => void;
  onClose: () => void;
};

const fold = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const CountryList = ({
  selected,
  onSelect,
}: Pick<Props, 'selected' | 'onSelect'>) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [countries] = useState(listCountries);
  const [query, setQuery] = useState('');
  const wanted = fold(query.trim()).replace(/^\+/, '');
  const matches = wanted
    ? countries
        .filter(
          ({id, name, code}) =>
            fold(name).includes(wanted) ||
            fold(englishName(id)).includes(wanted) ||
            code.startsWith(wanted),
        )
        .sort(
          (a, b) =>
            Number(fold(b.name).startsWith(wanted)) -
            Number(fold(a.name).startsWith(wanted)),
        )
    : countries
        .filter(({id}) => id === selected)
        .concat(countries.filter(({id}) => id !== selected));
  return (
    <>
      <View style={[styles.search, {backgroundColor: theme.inset}]}>
        <Icon name="search" color={theme.muted} size={20} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          accessibilityLabel={strings.searchCountries}
          placeholder={strings.countryOrCode}
          placeholderTextColor={theme.muted}
          autoCorrect={false}
          cursorColor={theme.accent}
          selectionColor={theme.accent}
          style={[styles.input, {color: theme.ink}]}
        />
      </View>
      <FlatList
        data={matches}
        keyExtractor={({id}) => id}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        initialNumToRender={14}
        contentContainerStyle={[
          styles.list,
          {paddingBottom: insets.bottom + 16},
        ]}
        ListEmptyComponent={
          <Text style={[styles.empty, {color: theme.muted}]}>
            {strings.noCountry(query.trim())}
          </Text>
        }
        renderItem={({item}) => (
          <Touchable
            pressedScale={0.98}
            accessibilityState={{selected: item.id === selected}}
            onPress={() => onSelect(item.id)}
            style={[
              styles.row,
              item.id === selected && {backgroundColor: theme.inset},
            ]}
          >
            <Flag country={item.id} size={24} />
            <Text numberOfLines={1} style={[styles.name, {color: theme.ink}]}>
              {item.name}
            </Text>
            <Text style={[styles.code, {color: theme.muted}]}>
              {leftToRight(`+${item.code}`)}
            </Text>
            <View style={styles.check}>
              {item.id === selected && (
                <Icon name="check" color={theme.ink} size={20} />
              )}
            </View>
          </Touchable>
        )}
      />
    </>
  );
};

export const CountrySheet = ({visible, selected, onSelect, onClose}: Props) => (
  <Sheet fill title={strings.yourCountry} visible={visible} onClose={onClose}>
    <CountryList selected={selected} onSelect={onSelect} />
    <KeyboardBacking />
  </Sheet>
);

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 16,
    borderRadius: radii.control,
  },
  input: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: 0,
    ...fonts.medium,
    fontSize: 18,
  },
  list: {
    paddingHorizontal: 8,
  },
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    borderRadius: radii.control,
  },
  name: {
    flex: 1,
    ...fonts.medium,
    fontSize: 18,
  },
  code: {
    ...latinFonts.bold,
    fontSize: 18,
    fontVariant: ['tabular-nums'],
  },
  check: {
    width: 20,
  },
  empty: {
    padding: 16,
    ...fonts.medium,
    fontSize: 18,
  },
});
