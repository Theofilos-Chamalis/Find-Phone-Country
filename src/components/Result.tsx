import React, {useEffect, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {leftToRight, strings} from '../i18n';
import {flagOf} from '../lib/countries';
import {localTime} from '../lib/localTime';
import type {LineType, Lookup, LookupStatus} from '../lib/lookup';
import {fonts, useTheme} from '../theme';
import {Icon, type IconName} from './Icon';
import {Listing} from './Listing';
import {NumberParts} from './NumberParts';

export type Action = 'call' | 'message' | 'copy' | 'search';

type Props = {
  result: Lookup;
  copied: boolean;
  onAction: (action: Action) => void;
};

const ACTIONS: {id: Action; icon: IconName; label: string; hint: string}[] = [
  {id: 'call', icon: 'phone', label: strings.call, hint: strings.callHint},
  {
    id: 'message',
    icon: 'message_square',
    label: strings.message,
    hint: strings.messageHint,
  },
  {id: 'copy', icon: 'copy', label: strings.copy, hint: strings.copyHint},
  {
    id: 'search',
    icon: 'search',
    label: strings.search,
    hint: strings.searchHint,
  },
];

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

export const Result = ({result, copied, onAction}: Props) => {
  const theme = useTheme();
  const {status, country, area, carrier, lineType, timeZones, segments} =
    result;
  return (
    <View style={styles.container}>
      <View style={styles.heading} accessibilityLiveRegion="polite">
        <Text style={styles.flag}>{country ? flagOf(country.id) : '🌐'}</Text>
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
          <View style={[styles.actions, {borderColor: theme.rule}]}>
            {ACTIONS.map(({id, icon, label, hint}) => (
              <Pressable
                key={id}
                accessibilityRole="button"
                accessibilityHint={hint}
                onPress={() => onAction(id)}
                style={({pressed}) => [
                  styles.action,
                  pressed && {backgroundColor: theme.pressed},
                ]}
              >
                <Icon
                  name={id === 'copy' && copied ? 'check' : icon}
                  color={theme.ink}
                />
                <Text
                  maxFontSizeMultiplier={1.4}
                  style={[styles.actionLabel, {color: theme.ink}]}
                >
                  {id === 'copy' && copied ? strings.copied : label}
                </Text>
              </Pressable>
            ))}
          </View>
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
  flag: {
    fontSize: 38,
    color: '#000',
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
  actions: {
    flexDirection: 'row',
    marginTop: 12,
    paddingVertical: 4,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  action: {
    flex: 1,
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 8,
  },
  actionLabel: {
    ...fonts.bold,
    fontSize: 15,
    textAlign: 'center',
  },
});
