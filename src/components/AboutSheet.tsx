import React from 'react';
import {
  I18nManager,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {displayName} from '../../app.json';
import {version} from '../../package.json';
import type {CallCardStatus} from '../hooks/useCallCard';
import {strings} from '../i18n';
import {ignoreError} from '../lib/ignoreError';
import {fonts, latinFonts, gradients, useTheme} from '../theme';
import {Badge} from './Badge';
import {Facts, type Fact} from './Facts';
import {Icon, type IconName} from './Icon';
import {Sheet} from './Sheet';
import {Touchable} from './Touchable';

type Props = {
  visible: boolean;
  callCardStatus: CallCardStatus;
  onCallCard: () => void;
  onClose: () => void;
};

const FACTS: Fact[] = [
  {
    icon: 'shield_check',
    title: strings.privateTitle,
    body: strings.privateBody,
  },
  {icon: 'text_select', title: strings.selectTitle, body: strings.selectBody},
  {icon: 'database', title: strings.dataTitle, body: strings.dataBody},
];

const LINKS: {icon: IconName; label: string; url: string}[] = [
  {
    icon: 'code_xml',
    label: strings.sourceCode,
    url: 'https://github.com/Theofilos-Chamalis/Find-Phone-Country',
  },
  {
    icon: 'mail',
    label: strings.writeDeveloper,
    url: 'mailto:theofxam@gmail.com?subject=Find%20Phone%20Country',
  },
];

export const AboutSheet = ({
  visible,
  callCardStatus,
  onCallCard,
  onClose,
}: Props) => {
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
            <Text style={[styles.body, {color: theme.muted}]}>
              {strings.version(version)}
            </Text>
            <Text style={[styles.body, {color: theme.muted}]}>
              {strings.madeBy('Theofilos Chamalis')}
            </Text>
          </View>
        </View>

        {callCardStatus !== 'unsupported' && (
          <View style={[styles.card, {backgroundColor: theme.sheetCard}]}>
            <Touchable onPress={onCallCard} style={styles.link}>
              <Badge icon="phone_incoming" />
              <Text style={[styles.linkLabel, {color: theme.ink}]}>
                {strings.callCard}
              </Text>
              <Text style={[styles.status, {color: theme.accent}]}>
                {callCardStatus === 'on' ? strings.on : strings.off}
              </Text>
            </Touchable>
          </View>
        )}

        <Facts facts={FACTS} />

        <View style={[styles.card, {backgroundColor: theme.sheetCard}]}>
          {LINKS.map(({icon, label, url}) => (
            <Touchable
              key={url}
              accessibilityRole="link"
              onPress={() => Linking.openURL(url).catch(ignoreError)}
              style={styles.link}
            >
              <Badge icon={icon} />
              <Text style={[styles.linkLabel, {color: theme.ink}]}>
                {label}
              </Text>
              <View style={I18nManager.isRTL && styles.mirrored}>
                <Icon name="arrow_up_right" color={theme.muted} size={20} />
              </View>
            </Touchable>
          ))}
        </View>
      </ScrollView>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
    paddingHorizontal: 16,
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
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: gradients.logo,
  },
  logoImage: {
    width: 114,
    height: 114,
  },
  name: {
    ...latinFonts.bold,
    fontSize: 22,
    lineHeight: 29,
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    paddingVertical: 4,
  },
  texts: {
    flex: 1,
  },
  body: {
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 22,
  },
  link: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  linkLabel: {
    flex: 1,
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  status: {
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  mirrored: {
    transform: [{scaleX: -1}],
  },
});
