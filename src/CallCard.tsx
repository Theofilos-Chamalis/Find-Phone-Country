import React, {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native';

import {Appear} from './components/Appear';
import {CallerCard} from './components/CallerCard';
import {useHomeCountry} from './hooks/useHomeCountry';
import {ignoreError} from './lib/ignoreError';
import {lookup} from './lib/lookup';
import {screenCall} from './lib/screenCall';
import {callWarningFor} from './lib/warnings';
import CallCardModule from './native/NativeCallCard';

type Props = {
  number: string;
  isUnverified: boolean;
  isExample: boolean;
};

const CallCard = ({number, isUnverified, isExample}: Props) => {
  const [home] = useHomeCountry();
  const [isSilenced, setIsSilenced] = useState(false);
  const result = lookup(number, home);
  const isUnknown = !result;

  useEffect(() => {
    if (!isExample) {
      screenCall(number, isUnverified).then(setIsSilenced, ignoreError);
    }
  }, [number, isUnverified, isExample]);

  useEffect(() => {
    if (isUnknown) {
      CallCardModule.hide();
    }
  }, [isUnknown]);

  return result ? (
    <Appear kind="drop" style={styles.space}>
      <CallerCard
        result={result}
        warning={callWarningFor(result, home, isUnverified)}
        isSilenced={isSilenced}
        onClose={() => CallCardModule.hide()}
      />
    </Appear>
  ) : null;
};

export default CallCard;

const styles = StyleSheet.create({
  space: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
});
