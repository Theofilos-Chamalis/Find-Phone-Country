import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {getCountry} from '../lib/countries';
import type {SilenceRules} from '../lib/silence';
import {fonts, useTheme} from '../theme';
import {Button} from './Button';
import {Flag} from './Flag';
import {RoundButton} from './RoundButton';
import {SwitchRow} from './SettingRow';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  rules: SilenceRules;
  onChange: (rules: SilenceRules) => void;
  onAddCountry: () => void;
  onClose: () => void;
};

type CountryProps = {
  id: string;
  onRemove: () => void;
};

const SilencedCountry = ({id, onRemove}: CountryProps) => {
  const theme = useTheme();
  const name = getCountry(id)?.name ?? id;
  return (
    <View style={styles.country}>
      <Flag country={id} size={24} />
      <Text style={[styles.name, {color: theme.ink}]}>{name}</Text>
      <RoundButton
        icon="x"
        label={strings.removeCountry(name)}
        onPress={onRemove}
        color={theme.muted}
        iconSize={18}
      />
    </View>
  );
};

export const SilenceSheet = ({
  visible,
  rules,
  onChange,
  onAddCountry,
  onClose,
}: Props) => {
  const theme = useTheme();
  const {fake, sales, countries} = rules;
  return (
    <Sheet title={strings.silenceCalls} visible={visible} onClose={onClose}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.body, {color: theme.ink}]}>
          {strings.silenceBody}
        </Text>
        <SwitchRow
          title={strings.silenceFake}
          isOn={fake}
          onPress={() => onChange({...rules, fake: !fake})}
        />
        <SwitchRow
          title={strings.silenceSales}
          isOn={sales}
          onPress={() => onChange({...rules, sales: !sales})}
        />
        <Text
          accessibilityRole="header"
          style={[styles.title, {color: theme.ink}]}
        >
          {strings.silenceCountries}
        </Text>
        {countries.length > 0 && (
          <View>
            {countries.map(id => (
              <SilencedCountry
                key={id}
                id={id}
                onRemove={() =>
                  onChange({
                    ...rules,
                    countries: countries.filter(country => country !== id),
                  })
                }
              />
            ))}
          </View>
        )}
        <View style={styles.add}>
          <Button
            kind="plain"
            label={strings.addCountry}
            onPress={onAddCountry}
          />
        </View>
        <Text style={[styles.note, {color: theme.muted}]}>
          {strings.silenceNote}
        </Text>
      </ScrollView>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
    paddingHorizontal: 16,
  },
  body: {
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 23,
    paddingHorizontal: 4,
    paddingBottom: 4,
  },
  title: {
    ...fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    paddingHorizontal: 4,
    paddingTop: 8,
  },
  country: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingStart: 4,
  },
  name: {
    flex: 1,
    ...fonts.medium,
    fontSize: 18,
    lineHeight: 24,
  },
  add: {
    flexDirection: 'row',
  },
  note: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 21,
    paddingHorizontal: 4,
  },
});
