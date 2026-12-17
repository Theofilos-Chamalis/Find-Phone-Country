import React, {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useMinute} from '../hooks/useMinute';
import {joinDetails, joinFlag, leftToRight, strings} from '../i18n';
import {
  listAreaCodes,
  searchAreaCodes,
  timeZonesOf,
  type AreaCode,
} from '../lib/areaCodes';
import {flagOf, getCountry, type Country} from '../lib/countries';
import {localTime} from '../lib/localTime';
import {fonts, latinFonts, radii, useTheme} from '../theme';
import {KeyboardBacking} from './KeyboardBacking';
import {Listing} from './Listing';
import {SearchField} from './SearchField';
import {Sheet} from './Sheet';

type Props = {
  country: string | undefined;
  visible: boolean;
  onClose: () => void;
};

const TimeThere = ({zones}: {zones: string[]}) => {
  const time = localTime(zones, useMinute());
  return time ? (
    <Listing
      label={strings.timeThere}
      value={joinDetails(
        time.text,
        time.isNight ? strings.nightThere : undefined,
      )}
    />
  ) : null;
};

const AreaCodeRow = ({areaCode}: {areaCode: AreaCode}) => {
  const theme = useTheme();
  const {name, others, code} = areaCode;
  return (
    <View accessible style={[styles.row, {borderColor: theme.rule}]}>
      <View style={styles.places}>
        <Text style={[styles.place, {color: theme.ink}]}>{name}</Text>
        {others !== '' && (
          <Text numberOfLines={1} style={[styles.others, {color: theme.muted}]}>
            {others}
          </Text>
        )}
      </View>
      <Text style={[styles.code, {color: theme.ink}]}>{leftToRight(code)}</Text>
    </View>
  );
};

const AreaCodes = ({country}: {country: Country}) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [areaCodes] = useState(() => listAreaCodes(country));
  const [query, setQuery] = useState('');
  const isSearching = query.trim() !== '';
  return (
    <>
      {!isSearching && (
        <View style={styles.facts}>
          <View style={[styles.country, {backgroundColor: theme.soft}]}>
            <Text style={[styles.callingCode, {color: theme.accent}]}>
              {leftToRight(`+${country.code}`)}
            </Text>
            <Text style={[styles.label, {color: theme.ink}]}>
              {strings.countryCode}
            </Text>
          </View>
          <TimeThere zones={timeZonesOf(country, areaCodes)} />
          {country.hasAreaCodes && (
            <Text
              accessibilityRole="header"
              style={[styles.title, {color: theme.ink}]}
            >
              {strings.areaCodes}
            </Text>
          )}
        </View>
      )}
      {country.hasAreaCodes && (
        <>
          <SearchField
            value={query}
            onChange={setQuery}
            label={strings.searchAreaCodes}
            placeholder={strings.cityOrCode}
          />
          <FlatList
            data={searchAreaCodes(areaCodes, query)}
            keyExtractor={({code}) => code}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            initialNumToRender={12}
            contentContainerStyle={[
              styles.list,
              {paddingBottom: insets.bottom + 16},
            ]}
            ListEmptyComponent={
              <Text style={[styles.empty, {color: theme.muted}]}>
                {strings.noCountry(query.trim())}
              </Text>
            }
            renderItem={({item}) => <AreaCodeRow areaCode={item} />}
          />
        </>
      )}
    </>
  );
};

export const AreaCodesSheet = ({country: id, visible, onClose}: Props) => {
  const country = getCountry(id);
  return (
    <Sheet
      fill={country?.hasAreaCodes}
      title={country && joinFlag(flagOf(country.id), country.name)}
      visible={visible}
      onClose={onClose}
    >
      {country && <AreaCodes key={country.id} country={country} />}
      <KeyboardBacking />
    </Sheet>
  );
};

const styles = StyleSheet.create({
  facts: {
    paddingHorizontal: 20,
  },
  country: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 12,
    marginHorizontal: -4,
    marginBottom: 8,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radii.control,
  },
  callingCode: {
    ...latinFonts.bold,
    fontSize: 34,
    lineHeight: 42,
    fontVariant: ['tabular-nums'],
  },
  label: {
    flexShrink: 1,
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 24,
  },
  title: {
    ...fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    marginTop: 8,
    marginBottom: 10,
  },
  list: {
    paddingHorizontal: 20,
  },
  row: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 9,
    borderBottomWidth: 1,
  },
  places: {
    flex: 1,
  },
  place: {
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 24,
  },
  others: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 20,
  },
  code: {
    ...latinFonts.bold,
    fontSize: 18,
    lineHeight: 24,
    fontVariant: ['tabular-nums'],
  },
  empty: {
    paddingVertical: 16,
    ...fonts.medium,
    fontSize: 18,
  },
});
