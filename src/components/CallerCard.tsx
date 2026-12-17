import React from 'react';
import {StyleSheet, Text, useWindowDimensions, View} from 'react-native';

import {displayName} from '../../app.json';
import {useMinute} from '../hooks/useMinute';
import {joinDetails, leftToRight, strings} from '../i18n';
import {localTime} from '../lib/localTime';
import type {Lookup} from '../lib/lookup';
import {LINE_TYPE_NAMES} from '../lib/lineTypeTexts';
import type {Warning} from '../lib/warnings';
import {WARNING_TEXTS} from '../lib/warningTexts';
import {
  callBackgrounds,
  callColors,
  fonts,
  latinFonts,
  radii,
  texts,
} from '../theme';
import {Appear} from './Appear';
import {Flag} from './Flag';
import {Icon} from './Icon';
import {RoundButton} from './RoundButton';
import {WorldMap} from './WorldMap';

type Props = {
  result: Lookup;
  warning: Warning | undefined;
  isSilenced?: boolean;
  margins?: number;
  onClose?: () => void;
};

const MAX_FONT_SCALE = 1.3;
const DEFAULT_MARGINS = 24;
const PADDING = 16;
const FLAG_SIZE = 40;
const FLAG_WIDTH = 48;
const FLAG_GAP = 14;
const MAP_HEIGHT = 150;
const PIN_FROM_END = 54;
const PIN_FROM_TOP = 78;
const PIN_SPACE = 2 * PIN_FROM_END - 28;
const NAME_SIZE = 27;
const NAME_LINE_HEIGHT = 1.22;
const WIDEST_LETTER = 0.62;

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

const nameTextFor = (name: string, width: number) => {
  const longestWord = Math.max(...name.split(' ').map(word => word.length));
  const fontSize = Math.min(NAME_SIZE, width / (longestWord * WIDEST_LETTER));
  return {fontSize, lineHeight: fontSize * NAME_LINE_HEIGHT};
};

const Line = ({text}: {text: string}) => (
  <Text
    numberOfLines={2}
    maxFontSizeMultiplier={MAX_FONT_SCALE}
    style={styles.line}
  >
    {text}
  </Text>
);

export const CallerCard = ({
  result,
  warning,
  isSilenced,
  margins = DEFAULT_MARGINS,
  onClose,
}: Props) => {
  const {country, callingCode, carrier, timeZones} = result;
  const time = localTime(timeZones, useMinute());
  const screen = useWindowDimensions();
  const width = screen.width - margins;
  const textWidth = width - 2 * PADDING - FLAG_WIDTH - FLAG_GAP - PIN_SPACE;
  const fontScale = Math.min(screen.fontScale, MAX_FONT_SCALE);
  const name = country?.name ?? leftToRight(`+${callingCode}`);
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
        focus={{end: PIN_FROM_END, top: PIN_FROM_TOP}}
        color={callColors.map}
      />
      <View style={styles.top}>
        <Text maxFontSizeMultiplier={1} style={styles.app}>
          {joinDetails(displayName, isSilenced ? strings.silenced : undefined)}
        </Text>
        {onClose && (
          <RoundButton
            icon="x"
            label={strings.close}
            onPress={onClose}
            color={callColors.ink}
            pressedColor={callColors.pressed}
            size={30}
            iconSize={16}
            style={styles.close}
          />
        )}
      </View>
      <View style={styles.place}>
        <Appear kind="pop" delay={90} style={styles.leading}>
          <Flag country={country?.id} size={FLAG_SIZE} />
        </Appear>
        <View style={styles.texts}>
          <Text
            numberOfLines={2}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
            style={[styles.country, nameTextFor(name, textWidth / fontScale)]}
          >
            {name}
          </Text>
          {lines.map(text => (
            <Line key={text} text={text} />
          ))}
        </View>
      </View>
      {warning && (
        <View style={styles.warning}>
          <Appear kind="pop" delay={270} style={styles.leading}>
            <Icon name="triangle_alert" color={callColors.ink} />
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
    padding: PADDING,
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
    color: callColors.faint,
  },
  close: {
    marginEnd: -4,
    backgroundColor: callColors.button,
  },
  place: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: FLAG_GAP,
    marginTop: 2,
    paddingEnd: PIN_SPACE,
  },
  leading: {
    width: FLAG_WIDTH,
    alignItems: 'center',
  },
  texts: {
    flex: 1,
  },
  country: {
    ...fonts.bold,
    color: callColors.ink,
  },
  line: {
    ...texts.item,
    color: callColors.ink,
  },
  warning: {
    flexDirection: 'row',
    gap: FLAG_GAP,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: callColors.rule,
  },
  warningTitle: {
    ...texts.label,
    color: callColors.ink,
  },
  warningBody: {
    ...texts.body,
    color: callColors.ink,
  },
});
