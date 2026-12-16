import React, {useEffect} from 'react';
import {StyleSheet} from 'react-native';

import {Appear} from './components/Appear';
import {CallerCard} from './components/CallerCard';
import {useHomeCountry} from './hooks/useHomeCountry';
import {lookup} from './lib/lookup';
import {callWarningFor} from './lib/warnings';
import CallCardModule from './native/NativeCallCard';

type Props = {
  number: string;
  isUnverified: boolean;
};

const CallCard = ({number, isUnverified}: Props) => {
  const [home] = useHomeCountry();
  const result = lookup(number, home);
  const isUnknown = !result;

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
