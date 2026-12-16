import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {displayName} from '../../app.json';
import {useMinute} from '../hooks/useMinute';
import {leftToRight, strings} from '../i18n';
import {localTime} from '../lib/localTime';
import type {Lookup} from '../lib/lookup';
import {LINE_TYPES} from '../lib/lineTypes';
import type {Warning} from '../lib/warnings';
import {WARNING_TEXTS} from '../lib/warningTexts';
import {fonts, gradients, latinFonts} from '../theme';
import {Flag} from './Flag';
import {Icon, type IconName} from './Icon';
import {RoundButton} from './RoundButton';

type Props = {
  result: Lookup;
  warning: Warning | undefined;
  onClose?: () => void;
};

const WHITE = '#FFFFFF';
const FAINT = '#FFFFFF2B';
const FAINT_PRESSED = '#FFFFFF59';
const MAX_FONT_SCALE = 1.3;

const BACKGROUNDS: Record<Warning, string> = {
  fake: gradients.danger,
  unverified: gradients.danger,
  expensive: gradients.caution,
  sales: gradients.caution,
};

const describe = ({status, area, lineType}: Lookup): string =>
  status === 'incomplete'
    ? strings.shortNumber
    : [area, lineType && LINE_TYPES[lineType]].filter(Boolean).join(' · ');

const Chip = ({icon, text}: {icon: IconName; text: string}) => (
  <View style={styles.chip}>
    <Icon name={icon} color={WHITE} size={16} />
    <Text
      numberOfLines={1}
      maxFontSizeMultiplier={MAX_FONT_SCALE}
      style={styles.chipText}
    >
      {text}
    </Text>
  </View>
);

export const CallerCard = ({result, warning, onClose}: Props) => {
  const {country, callingCode, carrier, timeZones} = result;
  const time = localTime(timeZones, useMinute());
  const detail = describe(result);
  return (
    <View
      accessibilityLiveRegion="assertive"
      style={[
        styles.card,
        {
          backgroundImage: warning ? BACKGROUNDS[warning] : gradients.calm,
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
            pressedColor={FAINT_PRESSED}
            size={36}
            iconSize={20}
            style={styles.close}
          />
        )}
      </View>
      <View style={styles.place}>
        <View style={styles.flag}>
          <Flag country={country?.id} size={34} />
        </View>
        <View style={styles.texts}>
          <Text
            numberOfLines={2}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
            style={styles.country}
          >
            {country?.name ?? leftToRight(`+${callingCode}`)}
          </Text>
          {detail !== '' && (
            <Text
              numberOfLines={2}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
              style={styles.detail}
            >
              {detail}
            </Text>
          )}
        </View>
      </View>
      {(time || carrier) && (
        <View style={styles.chips}>
          {time && (
            <Chip icon={time.isNight ? 'moon' : 'clock'} text={time.text} />
          )}
          {carrier && <Chip icon="radio_tower" text={carrier} />}
        </View>
      )}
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
    gap: 12,
    padding: 16,
    paddingTop: 12,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#FFFFFF33',
    overflow: 'hidden',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: -6,
    minHeight: 28,
  },
  app: {
    ...latinFonts.bold,
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFFD9',
  },
  close: {
    marginEnd: -6,
    marginVertical: -4,
    backgroundColor: FAINT,
  },
  place: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  flag: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: FAINT,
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
  detail: {
    ...fonts.medium,
    fontSize: 18,
    lineHeight: 24,
    color: WHITE,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    maxWidth: '100%',
    minHeight: 34,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: FAINT,
  },
  chipText: {
    flexShrink: 1,
    ...fonts.bold,
    fontSize: 16,
    lineHeight: 22,
    color: WHITE,
  },
  warning: {
    flexDirection: 'row',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: '#00000038',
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
