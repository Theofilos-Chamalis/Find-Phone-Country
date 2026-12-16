import React from 'react';
import {
  I18nManager,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import {displayName} from '../../app.json';
import {useMinute} from '../hooks/useMinute';
import {joinDetails, leftToRight, strings} from '../i18n';
import {localTime} from '../lib/localTime';
import type {Lookup} from '../lib/lookup';
import {LINE_TYPE_NAMES} from '../lib/lineTypeTexts';
import type {Warning} from '../lib/warnings';
import {WARNING_TEXTS} from '../lib/warningTexts';
import {callBackgrounds, fonts, latinFonts, radii} from '../theme';
import {Appear} from './Appear';
import {Flag} from './Flag';
import {Icon} from './Icon';
import {RoundButton} from './RoundButton';
import {WorldMap} from './WorldMap';

type Props = {
  result: Lookup;
  warning: Warning | undefined;
  onClose?: () => void;
};

const WHITE = '#FFFFFF';
const RULE = '#FFFFFF40';
const PRESSED = '#FFFFFF33';
const MAP = '#FFFFFF33';
const MAX_FONT_SCALE = 1.3;
const MARGINS = 24;
const MAP_HEIGHT = 150;
const PIN_FROM_EDGE = 54;
const PIN_FROM_TOP = 78;

const BACKGROUNDS: Record<Warning, string> = {
  fake: callBackgrounds.danger,
  unverified: callBackgrounds.danger,
  expensive: callBackgrounds.caution,
  sales: callBackgrounds.caution,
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
  const width = useWindowDimensions().width - MARGINS;
  const lines = [describe(result), joinDetails(time?.text, carrier)].filter(
    Boolean,
  );
  return (
    <View
      accessibilityLiveRegion="assertive"
      style={[
        styles.card,
        {
          backgroundImage: warning
            ? BACKGROUNDS[warning]
            : callBackgrounds.normal,
        },
      ]}
    >
      <WorldMap
        country={country?.id}
        width={width}
        height={MAP_HEIGHT}
        focus={{
          x: I18nManager.isRTL ? PIN_FROM_EDGE : width - PIN_FROM_EDGE,
          y: PIN_FROM_TOP,
        }}
        color={MAP}
      />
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
        <Appear kind="pop" order={2}>
          <Flag country={country?.id} size={40} />
        </Appear>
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
          <Appear kind="pop" order={6}>
            <Icon name="triangle_alert" color={WHITE} />
          </Appear>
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
    borderRadius: radii.card,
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
    paddingEnd: 2 * PIN_FROM_EDGE - 28,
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
