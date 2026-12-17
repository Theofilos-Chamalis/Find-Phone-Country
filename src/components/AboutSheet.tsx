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
import {fonts, latinFonts, LOGO_BACKGROUND, useTheme} from '../theme';
import {Facts, type Fact} from './Facts';
import {Icon} from './Icon';
import {Sheet} from './Sheet';
import {Touchable} from './Touchable';

type Props = {
  visible: boolean;
  callCardStatus: CallCardStatus;
  onCallCard: () => void;
  onClose: () => void;
};

const FACTS: Fact[] = [
  {title: strings.privateTitle, body: strings.privateBody},
  {title: strings.selectTitle, body: strings.selectBody},
  {title: strings.dataTitle, body: strings.dataBody},
];

const REPOSITORY = 'https://github.com/Theofilos-Chamalis/Find-Phone-Country';

const LINKS: {label: string; url: string}[] = [
  {
    label: strings.privacyPolicy,
    url: `${REPOSITORY}/blob/master/PRIVACY.md`,
  },
  {
    label: strings.sourceCode,
    url: REPOSITORY,
  },
  {
    label: strings.writeDeveloper,
    url: 'mailto:theofxam@gmail.com?subject=Find%20Phone%20Country',
  },
];

const CALL_CARD_STATES: Record<CallCardStatus, string> = {
  unsupported: strings.off,
  off: strings.off,
  blocked: strings.callCardBlocked,
  on: strings.on,
};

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
          <View style={[styles.links, {borderColor: theme.rule}]}>
            <Touchable
              pressedScale={1}
              onPress={onCallCard}
              style={styles.link}
            >
              <Text style={[styles.linkLabel, {color: theme.ink}]}>
                {strings.callCard}
              </Text>
              <Text style={[styles.status, {color: theme.accent}]}>
                {CALL_CARD_STATES[callCardStatus]}
              </Text>
            </Touchable>
          </View>
        )}

        <Facts facts={FACTS} />

        <View style={[styles.links, {borderColor: theme.rule}]}>
          {LINKS.map(({label, url}) => (
            <Touchable
              key={url}
              accessibilityRole="link"
              pressedScale={1}
              onPress={() => Linking.openURL(url).catch(ignoreError)}
              style={styles.link}
            >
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
    ...latinFonts.bold,
    fontSize: 22,
    lineHeight: 29,
  },
  links: {
    marginHorizontal: -16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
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
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 20,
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
