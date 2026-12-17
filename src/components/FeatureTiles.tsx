import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {fonts, radii, useTheme} from '../theme';
import {Icon, type IconName} from './Icon';

export type Feature = {
  icon: IconName;
  title: string;
  body: string;
  tone?: 'caution' | 'safe';
};

const Tile = ({icon, title, body, tone}: Feature) => {
  const theme = useTheme();
  const [background, color] = {
    plain: [theme.inset, theme.accent],
    caution: [theme.cautionSoft, theme.caution],
    safe: [theme.safeSoft, theme.safe],
  }[tone ?? 'plain'];
  return (
    <View accessible style={[styles.tile, {backgroundColor: background}]}>
      <Icon name={icon} color={color} size={26} />
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
        style={[styles.title, {color: theme.ink}]}
      >
        {title}
      </Text>
      <Text style={[styles.body, {color: theme.muted}]}>{body}</Text>
    </View>
  );
};

export const FeatureTiles = ({features}: {features: Feature[]}) => (
  <View style={styles.tiles}>
    {features.map(feature => (
      <Tile key={feature.title} {...feature} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  tiles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tile: {
    flexGrow: 1,
    flexBasis: '46%',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radii.control,
  },
  title: {
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 23,
    marginTop: 6,
  },
  body: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 20,
  },
});
