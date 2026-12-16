import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {leftToRight, strings} from '../i18n';
import type {LinkAction} from '../lib/links';
import {localTime} from '../lib/localTime';
import type {LineType, Lookup, LookupStatus} from '../lib/lookup';
import {fonts, useTheme} from '../theme';
import {Flag} from './Flag';
import {Listing} from './Listing';
import {NumberParts} from './NumberParts';
import {ResultActions} from './ResultActions';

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

const LINE_TYPES: Record<LineType, string> = {
  MOBILE: strings.typeMobile,
  FIXED_LINE: strings.typeLandline,
  FIXED_LINE_OR_MOBILE: strings.typeLandlineOrMobile,
  PREMIUM_RATE: strings.typePremium,
  TOLL_FREE: strings.typeTollFree,
  SHARED_COST: strings.typeSharedCost,
  VOIP: strings.typeVoip,
  PERSONAL_NUMBER: strings.typePersonal,
  PAGER: strings.typePager,
  UAN: strings.typeCompany,
  VOICEMAIL: strings.typeVoicemail,
};

const useMinute = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(timer);
  }, []);
  return now;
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
            {color: status === 'incomplete' ? theme.muted : theme.area},
          ]}
        >
          {STATUS[status]}
        </Text>
      ) : (
        <>
          <NumberParts segments={segments} />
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
          <ResultActions copied={copied} onCopy={onCopy} onOpen={onOpen} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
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
