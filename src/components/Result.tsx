import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {leftToRight, strings} from '../i18n';
import {LINE_TYPE_NAMES, lineTypeNote} from '../lib/lineTypeTexts';
import type {LinkAction} from '../lib/links';
import type {Lookup, LookupStatus} from '../lib/lookup';
import {warningFor} from '../lib/warnings';
import {fonts, useTheme} from '../theme';
import {Appear} from './Appear';
import {Card} from './Card';
import {Listing} from './Listing';
import {NumberParts} from './NumberParts';
import {ResultActions} from './ResultActions';
import {WarningNote} from './WarningNote';

type Props = {
  result: Lookup;
  home: string | undefined;
  copied: boolean;
  onChat?: () => void;
  onCopy: () => void;
  onOpen: (action: LinkAction) => void;
};

const STATUS: Record<Exclude<LookupStatus, 'valid'>, string> = {
  incomplete: strings.incomplete,
  'too-long': strings.tooLong,
  invalid: strings.invalid,
};

const Details = ({result, home}: Pick<Props, 'result' | 'home'>) => {
  const theme = useTheme();
  const {country, area, carrier, lineType, segments} = result;
  const warning = warningFor(result, home);
  return (
    <>
      <NumberParts segments={segments} />
      {warning && <WarningNote warning={warning} />}
      <View style={[styles.listings, {borderColor: theme.rule}]}>
        {area && <Listing label={strings.area} value={area} />}
        {lineType && (
          <Listing
            label={strings.type}
            value={LINE_TYPE_NAMES[lineType]}
            note={lineTypeNote(result)}
          />
        )}
        {carrier && (
          <Listing
            label={strings.carrier}
            value={carrier}
            note={country?.portable ? strings.mayHaveSwitched : undefined}
          />
        )}
        <Listing
          label={strings.dialledLocally}
          value={leftToRight(result.national)}
        />
      </View>
    </>
  );
};

export const Result = ({
  result,
  home,
  copied,
  onChat,
  onCopy,
  onOpen,
}: Props) => {
  const theme = useTheme();
  const {status} = result;
  return (
    <View>
      <Appear>
        <Card style={styles.card}>
          {status === 'valid' ? (
            <Details result={result} home={home} />
          ) : (
            <Text
              style={[
                styles.status,
                {color: status === 'incomplete' ? theme.muted : theme.error},
              ]}
            >
              {STATUS[status]}
            </Text>
          )}
        </Card>
      </Appear>
      {status === 'valid' && (
        <Appear delay={90}>
          <ResultActions
            copied={copied}
            onChat={onChat}
            onCopy={onCopy}
            onOpen={onOpen}
          />
        </Appear>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 6,
  },
  listings: {
    borderTopWidth: 1,
  },
  status: {
    ...fonts.medium,
    fontSize: 18,
    lineHeight: 25,
    paddingBottom: 10,
  },
});
