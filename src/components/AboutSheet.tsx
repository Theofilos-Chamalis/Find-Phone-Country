import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';

import {displayName} from '../../app.json';
import {version} from '../../package.json';
import {strings} from '../i18n';
import {edges, latinFonts, LOGO_BACKGROUND, texts, useTheme} from '../theme';
import {Facts, type Fact} from './Facts';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  onClose: () => void;
};

const FACTS: Fact[] = [
  {title: strings.privateTitle, body: strings.privateBody},
  {title: strings.selectTitle, body: strings.selectBody},
  {title: strings.dataTitle, body: strings.dataBody},
];

export const AboutSheet = ({visible, onClose}: Props) => {
  const theme = useTheme();
  return (
    <Sheet title={strings.about} visible={visible} onClose={onClose}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.app}>
          <View style={styles.logo}>
            <Image
              source={{uri: 'ic_launcher_foreground'}}
              style={styles.logoImage}
              fadeDuration={0}
              accessible={false}
            />
          </View>
          <View style={styles.texts}>
            <Text style={[styles.name, {color: theme.ink}]}>{displayName}</Text>
            <Text style={[texts.body, {color: theme.muted}]}>
              {strings.version(version)}
            </Text>
            <Text style={[texts.body, {color: theme.muted}]}>
              {strings.madeBy('Theofilos Chamalis')}
            </Text>
          </View>
        </View>

        <Facts facts={FACTS} />
      </ScrollView>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
    paddingHorizontal: edges.box,
  },
  app: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: LOGO_BACKGROUND,
  },
  logoImage: {
    width: 114,
    height: 114,
  },
  name: {
    ...texts.heading,
    ...latinFonts.bold,
  },
  texts: {
    flex: 1,
  },
});
