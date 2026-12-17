import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';

import type {CallCardStatus} from '../hooks/useCallCard';
import {leftToRight, strings} from '../i18n';
import {lookup} from '../lib/lookup';
import CallCard from '../native/NativeCallCard';
import {callColors, fonts, latinFonts, radii, useTheme} from '../theme';
import {Button} from './Button';
import {CallerCard} from './CallerCard';
import {ContactCalls} from './ContactCalls';
import {Facts, type Fact} from './Facts';
import {MissedCalls} from './MissedCalls';
import {SettingRow} from './SettingRow';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  status: CallCardStatus;
  isSilencing: boolean;
  onTurnOn: () => Promise<CallCardStatus>;
  onSilence: () => void;
  onClose: () => void;
};

const EXAMPLE = '+442079460958';
const CONTENT_PADDING = 16;
const PHONE_PADDING = 14;

const TITLES: Record<CallCardStatus, string> = {
  unsupported: strings.callCard,
  off: strings.callCardTitle,
  blocked: strings.callCardBlocked,
  on: strings.callCardReady,
};

const OFFER_FACTS: Fact[] = [
  {body: strings.cardShowsBody},
  {body: strings.cardWarnsBody},
  {body: strings.cardPrivateBody},
  {body: strings.cardRecentBody},
  {body: strings.cardContactsBody},
];

const READY_FACTS: Fact[] = [{body: strings.callCardReadyBody}];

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
        margins={2 * (CONTENT_PADDING + PHONE_PADDING)}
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
      <Text style={[styles.note, {color: theme.muted}]}>
        {isStillOff ? strings.stillOff : strings.oneCallerApp}
      </Text>
      <Button label={strings.turnOn} onPress={turnOn} />
    </>
  );
};

export const CallCardSheet = ({
  visible,
  status,
  isSilencing,
  onTurnOn,
  onSilence,
  onClose,
}: Props) => {
  const theme = useTheme();
  return (
    <Sheet title={TITLES[status]} visible={visible} onClose={onClose}>
      <ScrollView contentContainerStyle={styles.content}>
        <Preview />
        {status === 'blocked' ? (
          <Text style={[styles.body, {color: theme.muted}]}>
            {strings.callCardBlockedBody}
          </Text>
        ) : (
          <Facts facts={status === 'on' ? READY_FACTS : OFFER_FACTS} />
        )}
        {status === 'on' && (
          <>
            <ContactCalls />
            <MissedCalls />
            <SettingRow
              title={strings.silenceCalls}
              body={strings.silenceCallsBody}
              onPress={onSilence}
            >
              <Text style={[styles.state, {color: theme.accent}]}>
                {isSilencing ? strings.on : strings.off}
              </Text>
            </SettingRow>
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
    paddingHorizontal: CONTENT_PADDING,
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
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 25,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  state: {
    ...fonts.bold,
    fontSize: 17,
    lineHeight: 24,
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
