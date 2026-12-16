import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { flagOf } from '../lib/countries';
import { localTime } from '../lib/localTime';
import type { Lookup, LookupStatus } from '../lib/lookup';
import { fonts, useTheme } from '../theme';
import { Icon, type IconName } from './Icon';
import { Listing } from './Listing';
import { NumberParts } from './NumberParts';

export type Action = 'call' | 'message' | 'copy' | 'search';

type Props = {
  result: Lookup;
  onAction: (action: Action) => void;
};

const ACTIONS: { id: Action; icon: IconName; label: string; hint: string }[] = [
  { id: 'call', icon: 'phone', label: 'Call', hint: 'Opens your phone app' },
  {
    id: 'message',
    icon: 'message_square',
    label: 'Message',
    hint: 'Opens your messages app',
  },
  { id: 'copy', icon: 'copy', label: 'Copy', hint: 'Copies the full number' },
  {
    id: 'search',
    icon: 'search',
    label: 'Search',
    hint: 'Searches the web for this number',
  },
];

const STATUS: Record<Exclude<LookupStatus, 'valid'>, string> = {
  incomplete: 'Keep typing. This number isn’t complete yet.',
  'too-long': 'This number has too many digits.',
  invalid: 'No real number looks like this. Check the digits.',
};

const useMinute = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(timer);
  }, []);
  return now;
};

const TimeListing = ({ zones }: { zones: string[] }) => {
  const time = localTime(zones, useMinute());
  return time ? (
    <Listing
      label="Local time"
      value={time.text}
      note={time.isNight ? 'It’s night there' : undefined}
    />
  ) : null;
};

export const Result = ({ result, onAction }: Props) => {
  const theme = useTheme();
  const { status, country, area, carrier, lineType, timeZones, segments } =
    result;
  return (
    <View style={styles.container}>
      <View style={styles.heading} accessibilityLiveRegion="polite">
        <Text style={styles.flag}>{country ? flagOf(country.id) : '🌐'}</Text>
        <Text
          accessibilityRole="header"
          style={[styles.country, { color: theme.ink }]}
        >
          {country?.name ??
            (status === 'valid' ? 'International' : `+${result.callingCode}`)}
        </Text>
      </View>

      {status !== 'valid' ? (
        <Text
          style={[
            styles.status,
            { color: status === 'incomplete' ? theme.muted : theme.area },
          ]}
        >
          {STATUS[status]}
        </Text>
      ) : (
        <>
          <NumberParts segments={segments} />
          {area && <Listing label="Area" value={area} />}
          {lineType && <Listing label="Type" value={lineType} />}
          {carrier && (
            <Listing
              label="Carrier"
              value={carrier}
              note={country?.portable ? 'May have switched since' : undefined}
            />
          )}
          <TimeListing zones={timeZones} />
          <Listing label="Dialled locally" value={result.national} />
          <View style={[styles.actions, { borderColor: theme.rule }]}>
            {ACTIONS.map(({ id, icon, label, hint }) => (
              <Pressable
                key={id}
                accessibilityRole="button"
                accessibilityHint={hint}
                onPress={() => onAction(id)}
                style={({ pressed }) => [
                  styles.action,
                  pressed && { backgroundColor: theme.pressed },
                ]}
              >
                <Icon name={icon} color={theme.ink} />
                <Text
                  maxFontSizeMultiplier={1.4}
                  style={[styles.actionLabel, { color: theme.ink }]}
                >
                  {label}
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
    fontFamily: fonts.bold,
    fontSize: 32,
    lineHeight: 38,
  },
  status: {
    fontFamily: fonts.medium,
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
    fontFamily: fonts.bold,
    fontSize: 15,
  },
});
