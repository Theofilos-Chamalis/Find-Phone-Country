import React from 'react';
import {
  I18nManager,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {version} from '../../package.json';
import {strings} from '../i18n';
import {fonts, latinFonts, launcherYellow, useTheme} from '../theme';
import {Icon, type IconName} from './Icon';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  onClose: () => void;
};

const FACTS: {icon: IconName; title: string; body: string}[] = [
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

const Badge = ({icon}: {icon: IconName}) => {
  const theme = useTheme();
  return (
    <View style={[styles.badge, {backgroundColor: theme.badge}]}>
      <Icon name={icon} color={theme.badgeInk} size={20} />
    </View>
  );
};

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
            <Text style={[styles.name, {color: theme.ink}]}>
              Find Phone Country
            </Text>
            <Text style={[styles.body, {color: theme.muted}]}>
              {strings.version(version)}
            </Text>
            <Text style={[styles.body, {color: theme.muted}]}>
              {strings.madeBy('Theofilos Chamalis')}
            </Text>
          </View>
        </View>

        <View style={[styles.card, {backgroundColor: theme.card}]}>
          {FACTS.map(({icon, title, body}) => (
            <View key={icon} style={styles.fact}>
              <Badge icon={icon} />
              <View style={styles.texts}>
                <Text style={[styles.title, {color: theme.ink}]}>{title}</Text>
                <Text style={[styles.body, {color: theme.muted}]}>{body}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.card, {backgroundColor: theme.card}]}>
          {LINKS.map(({icon, label, url}) => (
            <Pressable
              key={url}
              accessibilityRole="link"
              onPress={() => Linking.openURL(url).catch(() => undefined)}
              style={({pressed}) => [
                styles.link,
                pressed && {backgroundColor: theme.pressed},
              ]}
            >
              <Badge icon={icon} />
              <Text style={[styles.linkLabel, {color: theme.ink}]}>
                {label}
              </Text>
              <View style={I18nManager.isRTL && styles.mirrored}>
                <Icon name="arrow_up_right" color={theme.muted} size={20} />
              </View>
            </Pressable>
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
    backgroundColor: launcherYellow,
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
  fact: {
    flexDirection: 'row',
    gap: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    flex: 1,
  },
  title: {
    ...fonts.bold,
    fontSize: 18,
    lineHeight: 24,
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
  mirrored: {
    transform: [{scaleX: -1}],
  },
});
