import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {displayName} from '../../app.json';
import {useMinute} from '../hooks/useMinute';
import {joinDetails, leftToRight, strings} from '../i18n';
import {localTime} from '../lib/localTime';
import type {Lookup} from '../lib/lookup';
import {LINE_TYPE_NAMES} from '../lib/lineTypeTexts';
import type {Warning} from '../lib/warnings';
import {WARNING_TEXTS} from '../lib/warningTexts';
import {callColors, fonts, latinFonts} from '../theme';
import {Flag} from './Flag';
import {Icon} from './Icon';
import {RoundButton} from './RoundButton';

type Props = {
  result: Lookup;
  warning: Warning | undefined;
  onClose?: () => void;
};

const WHITE = '#FFFFFF';
const RULE = '#FFFFFF40';
const PRESSED = '#FFFFFF33';
const MAX_FONT_SCALE = 1.3;

const BACKGROUNDS: Record<Warning, string> = {
  fake: callColors.danger,
  unverified: callColors.danger,
  expensive: callColors.caution,
  sales: callColors.caution,
};

const describe = ({status, area, lineType}: Lookup): string =>
  status === 'incomplete'
    ? strings.shortNumber
    : joinDetails(area, lineType && LINE_TYPE_NAMES[lineType]);

const Line = ({text}: {text: string}) => (
  <Text
    numberOfLines={2}
    maxFontSizeMultiplier={MAX_FONT_SCALE}
    style={styles.line}
  >
    {text}
  </Text>
);

export const CallerCard = ({result, warning, onClose}: Props) => {
  const {country, callingCode, carrier, timeZones} = result;
  const time = localTime(timeZones, useMinute());
  const lines = [describe(result), joinDetails(time?.text, carrier)].filter(
    Boolean,
  );
  return (
    <View
      accessibilityLiveRegion="assertive"
      style={[
        styles.card,
        {
          backgroundColor: warning ? BACKGROUNDS[warning] : callColors.normal,
        },
      ]}
    >
      <View style={styles.top}>
        <Text maxFontSizeMultiplier={1} style={styles.app}>
          {displayName}
        </Text>
        {onClose && (
          <RoundButton
            icon="x"
            label={strings.close}
            onPress={onClose}
            color={WHITE}
            pressedColor={PRESSED}
            size={36}
            iconSize={20}
            style={styles.close}
          />
        )}
      </View>
      <View style={styles.place}>
        <Flag country={country?.id} size={40} />
        <View style={styles.texts}>
          <Text
            numberOfLines={2}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
            style={styles.country}
          >
            {country?.name ?? leftToRight(`+${callingCode}`)}
          </Text>
          {lines.map(text => (
            <Line key={text} text={text} />
          ))}
        </View>
      </View>
      {warning && (
        <View style={styles.warning}>
          <Icon name="triangle_alert" color={WHITE} />
          <View style={styles.texts}>
            <Text
              maxFontSizeMultiplier={MAX_FONT_SCALE}
              style={styles.warningTitle}
            >
              {WARNING_TEXTS[warning].title}
            </Text>
            <Text
              maxFontSizeMultiplier={MAX_FONT_SCALE}
              style={styles.warningBody}
            >
              {WARNING_TEXTS[warning].body}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    paddingTop: 10,
    borderRadius: 14,
    overflow: 'hidden',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 30,
  },
  app: {
    ...latinFonts.medium,
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFFE0',
  },
  close: {
    marginEnd: -8,
    marginVertical: -3,
  },
  place: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 2,
  },
  texts: {
    flex: 1,
  },
  country: {
    ...fonts.bold,
    fontSize: 27,
    lineHeight: 33,
    color: WHITE,
  },
  line: {
    ...fonts.medium,
    fontSize: 17,
    lineHeight: 23,
    color: WHITE,
  },
  warning: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: RULE,
  },
  warningTitle: {
    ...fonts.bold,
    fontSize: 18,
    lineHeight: 24,
    color: WHITE,
  },
  warningBody: {
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 22,
    color: WHITE,
  },
});
