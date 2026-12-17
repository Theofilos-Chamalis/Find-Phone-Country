import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';

import type {CallCardStatus} from '../hooks/useCallCard';
import {leftToRight, strings} from '../i18n';
import {lookup} from '../lib/lookup';
import CallCard from '../native/NativeCallCard';
import {callColors, edges, latinFonts, radii, texts, useTheme} from '../theme';
import {Button} from './Button';
import {CallCardOffer} from './CallCardOffer';
import {CallerCard} from './CallerCard';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  status: CallCardStatus;
  onTurnOn: () => Promise<CallCardStatus>;
  onClose: () => void;
};

const EXAMPLE = '+442079460958';
const PHONE_PADDING = 14;

const TITLES: Record<CallCardStatus, string> = {
  unsupported: strings.callCard,
  off: strings.callCardTitle,
  blocked: strings.callCardBlocked,
  on: strings.callCardReady,
};

const Preview = () => {
  const result = lookup(EXAMPLE, undefined);
  return result ? (
    <View importantForAccessibility="no-hide-descendants" style={styles.phone}>
      <Text maxFontSizeMultiplier={1} style={styles.number}>
        {leftToRight(result.international)}
      </Text>
      <CallerCard
        result={result}
        warning={undefined}
        margins={2 * (edges.box + PHONE_PADDING)}
      />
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
      {isStillOff && (
        <Text
          accessibilityLiveRegion="polite"
          style={[styles.stillOff, {color: theme.error}]}
        >
          {strings.stillOff}
        </Text>
      )}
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
        {status === 'off' && <CallCardOffer />}
        {status === 'blocked' && (
          <Text style={[styles.body, {color: theme.ink}]}>
            {strings.callCardBlockedBody}
          </Text>
        )}
        {status === 'on' && (
          <>
            <Text style={[styles.body, {color: theme.ink}]}>
              {strings.callCardReadyBody}
            </Text>
            <Text style={[styles.body, {color: theme.muted}]}>
              {strings.callCardOptions}
            </Text>
          </>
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
    paddingHorizontal: edges.box,
  },
  phone: {
    gap: 12,
    padding: PHONE_PADDING,
    paddingTop: 16,
    borderRadius: radii.card,
    backgroundColor: callColors.screen,
  },
  number: {
    ...latinFonts.medium,
    fontSize: 22,
    lineHeight: 28,
    color: callColors.ink,
    textAlign: 'center',
  },
  body: {
    ...texts.body,
    paddingHorizontal: 4,
  },
  footer: {
    gap: 10,
    paddingHorizontal: edges.box,
    paddingTop: 14,
  },
  stillOff: {
    ...texts.note,
    paddingHorizontal: 4,
  },
});
