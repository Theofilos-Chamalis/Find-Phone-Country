import React from 'react';
import {ScrollView, StyleSheet, Text} from 'react-native';

import {strings} from '../i18n';
import {getCountry} from '../lib/countries';
import type {SilenceRules} from '../lib/silence';
import {edges, texts, useTheme} from '../theme';
import {Flag} from './Flag';
import {RoundButton} from './RoundButton';
import {Row, RowGroup, RowIcon, SwitchRow} from './Row';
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
    <Row leading={<Flag country={id} size={20} />} title={name}>
      <RoundButton
        icon="x"
        label={strings.removeCountry(name)}
        onPress={onRemove}
        color={theme.line}
        iconSize={16}
        style={styles.remove}
      />
    </Row>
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
        <Text style={[texts.body, styles.text, {color: theme.muted}]}>
          {strings.silenceBody}
        </Text>
        <RowGroup>
          <SwitchRow
            leading={<RowIcon name="shield_alert" />}
            title={strings.silenceFake}
            isOn={fake}
            onPress={() => onChange({...rules, fake: !fake})}
          />
          <SwitchRow
            leading={<RowIcon name="megaphone" />}
            title={strings.silenceSales}
            isOn={sales}
            onPress={() => onChange({...rules, sales: !sales})}
          />
        </RowGroup>
        <RowGroup title={strings.silenceCountries}>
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
          <Row
            leading={<RowIcon name="plus" />}
            title={strings.addCountry}
            onPress={onAddCountry}
          />
        </RowGroup>
        <Text style={[texts.note, styles.text, {color: theme.muted}]}>
          {strings.silenceNote}
        </Text>
      </ScrollView>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 14,
    paddingHorizontal: edges.box,
  },
  text: {
    paddingHorizontal: 4,
  },
  remove: {
    marginVertical: -8,
    marginEnd: -14,
  },
});
