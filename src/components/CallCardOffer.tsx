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

const TERMS: Feature[] = [
  {
    icon: 'contact_round',
    title: strings.unsavedOnly,
    body: strings.unsavedOnlyBody,
  },
  {
    icon: 'phone',
    title: strings.oneCallerApp,
    body: strings.oneCallerAppBody,
  },
];

const Term = ({icon, title, body}: Feature) => {
  const theme = useTheme();
  return (
    <View accessible style={styles.term}>
      <Icon name={icon} color={theme.muted} size={22} />
      <View style={styles.termTexts}>
        <Text style={[styles.title, {color: theme.ink}]}>{title}</Text>
        <Text style={[styles.body, {color: theme.muted}]}>{body}</Text>
      </View>
    </View>
  );
};

export const CallCardOffer = () => {
  const theme = useTheme();
  return (
    <>
      <FeatureTiles features={FEATURES} />
      <View style={[styles.terms, {backgroundColor: theme.inset}]}>
        {TERMS.map(term => (
          <Term key={term.title} {...term} />
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  terms: {
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radii.control,
  },
  term: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  termTexts: {
    flex: 1,
  },
  title: {
    ...fonts.bold,
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 20,
  },
});
