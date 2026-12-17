import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {leftToRight, strings} from '../i18n';
import {englishName, listCountries} from '../lib/countries';
import {fold} from '../lib/fold';
import {latinFonts, fonts, radii, useTheme} from '../theme';
import {Flag} from './Flag';
import {Icon} from './Icon';
import {KeyboardBacking} from './KeyboardBacking';
import {RoundButton} from './RoundButton';
import {SearchField} from './SearchField';
import {Sheet} from './Sheet';
import {Touchable} from './Touchable';

type Props = {
  title: string;
  visible: boolean;
  selected?: string;
  onSelect: (id: string) => void;
  onShowCodes?: (id: string) => void;
  onClose: () => void;
};

const CountryList = ({
  selected,
  onSelect,
  onShowCodes,
}: Pick<Props, 'selected' | 'onSelect' | 'onShowCodes'>) => {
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
      <SearchField
        value={query}
        onChange={setQuery}
        label={strings.searchCountries}
        placeholder={strings.countryOrCode}
      />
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
          <View
            style={[
              styles.row,
              item.id === selected && {backgroundColor: theme.inset},
            ]}
          >
            <Touchable
              pressedScale={0.98}
              accessibilityState={{selected: item.id === selected}}
              onPress={() => onSelect(item.id)}
              style={styles.country}
            >
              <Flag country={item.id} size={24} />
              <Text numberOfLines={1} style={[styles.name, {color: theme.ink}]}>
                {item.name}
              </Text>
              {item.id === selected && (
                <Icon name="check" color={theme.ink} size={20} />
              )}
              <Text style={[styles.code, {color: theme.muted}]}>
                {leftToRight(`+${item.code}`)}
              </Text>
            </Touchable>
            {onShowCodes && (
              <View style={styles.codes}>
                {item.hasAreaCodes && (
                  <RoundButton
                    icon="map"
                    label={strings.areaCodesOf(item.name)}
                    onPress={() => onShowCodes(item.id)}
                    color={theme.accent}
                  />
                )}
              </View>
            )}
          </View>
        )}
      />
    </>
  );
};

export const CountrySheet = ({
  title,
  visible,
  onClose,
  ...listProps
}: Props) => (
  <Sheet fill title={title} visible={visible} onClose={onClose}>
    <CountryList {...listProps} />
    <KeyboardBacking />
  </Sheet>
);

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.control,
  },
  country: {
    flex: 1,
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
  codes: {
    width: 52,
  },
  empty: {
    padding: 16,
    ...fonts.medium,
    fontSize: 18,
  },
});
