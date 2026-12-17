import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {strings} from '../i18n';
import {fonts, radii, useTheme} from '../theme';
import {FeatureTiles, type Feature} from './FeatureTiles';
import {Icon} from './Icon';

const FEATURES: Feature[] = [
  {icon: 'globe', title: strings.cardShows, body: strings.cardShowsBody},
  {
    icon: 'shield_alert',
    title: strings.cardWarns,
    body: strings.cardWarnsBody,
    tone: 'caution',
  },
  {
    icon: 'lock',
    title: strings.cardPrivate,
    body: strings.cardPrivateBody,
    tone: 'safe',
  },
  {icon: 'history', title: strings.cardRecent, body: strings.cardRecentBody},
];

export const CallCardOffer = () => {
  const theme = useTheme();
  return (
    <>
      <FeatureTiles features={FEATURES} />
      <View style={[styles.terms, {backgroundColor: theme.inset}]}>
        <Icon name="info" color={theme.muted} size={20} />
        <View style={styles.termTexts}>
          <Text style={[styles.note, {color: theme.muted}]}>
            {strings.cardContactsBody}
          </Text>
          <Text style={[styles.note, {color: theme.muted}]}>
            {strings.oneCallerApp}
          </Text>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  terms: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
    borderRadius: radii.control,
  },
  termTexts: {
    flex: 1,
    gap: 4,
  },
  note: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 20,
  },
});
