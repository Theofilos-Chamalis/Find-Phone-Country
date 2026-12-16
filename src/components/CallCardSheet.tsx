import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';

import type {CallCardStatus} from '../hooks/useCallCard';
import {leftToRight, strings} from '../i18n';
import {lookup} from '../lib/lookup';
import CallCard from '../native/NativeCallCard';
import {fonts, latinFonts, useTheme} from '../theme';
import {Button} from './Button';
import {CallerCard} from './CallerCard';
import {Facts, type Fact} from './Facts';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  status: CallCardStatus;
  onTurnOn: () => Promise<CallCardStatus>;
  onClose: () => void;
};

const EXAMPLE = '+442079460958';

const TITLES: Record<CallCardStatus, string> = {
  unsupported: strings.callCard,
  off: strings.callCardTitle,
  blocked: strings.callCardBlocked,
  on: strings.callCardReady,
};

const FACTS: Fact[] = [
  {
    icon: 'phone_incoming',
    title: strings.cardShowsTitle,
    body: strings.cardShowsBody,
  },
  {
    icon: 'triangle_alert',
    title: strings.cardWarnsTitle,
    body: strings.cardWarnsBody,
  },
  {
    icon: 'shield_check',
    title: strings.cardPrivateTitle,
    body: strings.cardPrivateBody,
  },
];

const Preview = () => {
  const result = lookup(EXAMPLE, undefined);
  return result ? (
    <View importantForAccessibility="no-hide-descendants" style={styles.phone}>
      <Text maxFontSizeMultiplier={1} style={styles.number}>
        {leftToRight(result.international)}
      </Text>
      <CallerCard result={result} warning={undefined} />
    </View>
  ) : null;
};

const TurnOn = ({onTurnOn}: Pick<Props, 'onTurnOn'>) => {
  const theme = useTheme();
  const [isStillOff, setIsStillOff] = useState(false);
  const turnOn = async () => {
    const status = await onTurnOn().catch(() => 'off');
    setIsStillOff(status === 'off');
  };
  return (
    <>
      <Text style={[styles.note, {color: theme.muted}]}>
        {isStillOff ? strings.stillOff : strings.oneCallerApp}
      </Text>
      <Button label={strings.turnOn} onPress={turnOn} />
    </>
  );
};

export const CallCardSheet = ({visible, status, onTurnOn, onClose}: Props) => {
  const theme = useTheme();
  return (
    <Sheet title={TITLES[status]} visible={visible} onClose={onClose}>
      <ScrollView contentContainerStyle={styles.content}>
        <Preview />
        {status === 'off' ? (
          <Facts facts={FACTS} />
        ) : (
          <Text style={[styles.body, {color: theme.muted}]}>
            {status === 'on'
              ? strings.callCardReadyBody
              : strings.callCardBlockedBody}
          </Text>
        )}
      </ScrollView>
      <View style={styles.footer}>
        {status === 'off' && <TurnOn onTurnOn={onTurnOn} />}
        {status === 'blocked' && (
          <Button
            label={strings.allow}
            onPress={() => CallCard.openOverlaySettings()}
          />
        )}
        {status === 'on' && (
          <>
            <Button
              label={strings.showExample}
              onPress={() => CallCard.showExample(EXAMPLE)}
            />
            <Button
              kind="plain"
              label={strings.turnOff}
              onPress={() => CallCard.openDefaultApps()}
            />
          </>
        )}
      </View>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 12,
    paddingHorizontal: 16,
  },
  phone: {
    gap: 12,
    padding: 14,
    paddingTop: 16,
    borderRadius: 28,
    backgroundImage: 'linear-gradient(180deg, #2A3350, #0B1020)',
  },
  number: {
    ...latinFonts.medium,
    fontSize: 22,
    lineHeight: 28,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  body: {
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 25,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  footer: {
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  note: {
    ...fonts.medium,
    fontSize: 15,
    lineHeight: 21,
    paddingHorizontal: 4,
  },
});
