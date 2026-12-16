import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {useMinute} from '../hooks/useMinute';
import {leftToRight, strings} from '../i18n';
import {LINE_TYPES} from '../lib/lineTypes';
import type {LinkAction} from '../lib/links';
import {localTime} from '../lib/localTime';
import type {Lookup, LookupStatus} from '../lib/lookup';
import {warningFor} from '../lib/warnings';
import {fonts, useTheme} from '../theme';
import {Flag} from './Flag';
import {Listing} from './Listing';
import {NumberParts} from './NumberParts';
import {ResultActions} from './ResultActions';
import {WarningNote} from './WarningNote';

type Props = {
  result: Lookup;
  copied: boolean;
  onCopy: () => void;
  onOpen: (action: LinkAction) => void;
};

const STATUS: Record<Exclude<LookupStatus, 'valid'>, string> = {
  incomplete: strings.incomplete,
  'too-long': strings.tooLong,
  invalid: strings.invalid,
};

const TimeListing = ({zones}: {zones: string[]}) => {
  const time = localTime(zones, useMinute());
  return time ? (
    <Listing
      label={strings.localTime}
      value={time.text}
      note={time.isNight ? strings.nightThere : undefined}
    />
  ) : null;
};

export const Result = ({result, copied, onCopy, onOpen}: Props) => {
  const theme = useTheme();
  const {status, country, area, carrier, lineType, timeZones, segments} =
    result;
  const warning = warningFor(result);
  return (
    <View style={styles.container}>
      <View style={styles.heading} accessibilityLiveRegion="polite">
        <Flag country={country?.id} size={38} />
        <Text
          accessibilityRole="header"
          style={[styles.country, {color: theme.ink}]}
        >
          {country?.name ??
            (status === 'valid'
              ? strings.international
              : leftToRight(`+${result.callingCode}`))}
        </Text>
      </View>

      {status !== 'valid' ? (
        <Text
          style={[
            styles.status,
            {color: status === 'incomplete' ? theme.muted : theme.dangerInk},
          ]}
        >
          {STATUS[status]}
        </Text>
      ) : (
        <>
          <NumberParts segments={segments} />
          {warning && <WarningNote warning={warning} />}
          <View
            style={[
              styles.card,
              {backgroundColor: theme.card, borderColor: theme.rule},
            ]}
          >
            {area && <Listing label={strings.area} value={area} />}
            {lineType && (
              <Listing label={strings.type} value={LINE_TYPES[lineType]} />
            )}
            {carrier && (
              <Listing
                label={strings.carrier}
                value={carrier}
                note={country?.portable ? strings.mayHaveSwitched : undefined}
              />
            )}
            <TimeListing zones={timeZones} />
            <Listing
              label={strings.dialledLocally}
              value={leftToRight(result.national)}
            />
          </View>
          <ResultActions copied={copied} onCopy={onCopy} onOpen={onOpen} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 16,
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
  },
  container: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 12,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  country: {
    flex: 1,
    ...fonts.bold,
    fontSize: 32,
    lineHeight: 38,
  },
  status: {
    ...fonts.medium,
    fontSize: 18,
    lineHeight: 25,
    marginTop: 10,
  },
});
