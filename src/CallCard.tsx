import React, {useEffect} from 'react';
import {Animated, StyleSheet, useAnimatedValue} from 'react-native';

import {CallerCard} from './components/CallerCard';
import {useHomeCountry} from './hooks/useHomeCountry';
import {lookup} from './lib/lookup';
import {spring} from './lib/motion';
import {callWarningFor} from './lib/warnings';
import CallCardModule from './native/NativeCallCard';

type Props = {
  number: string;
  isUnverified: boolean;
};

const CallCard = ({number, isUnverified}: Props) => {
  const [home] = useHomeCountry();
  const entered = useAnimatedValue(0);
  const result = lookup(number, home);
  const isUnknown = !result;

  useEffect(() => {
    if (isUnknown) {
      CallCardModule.hide();
      return;
    }
    spring(entered, 1).start();
  }, [entered, isUnknown]);

  return result ? (
    <Animated.View
      style={[
        styles.space,
        {
          opacity: entered.interpolate({
            inputRange: [0, 0.5],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          }),
          transform: [
            {
              translateY: entered.interpolate({
                inputRange: [0, 1],
                outputRange: [-28, 0],
              }),
            },
            {
              scale: entered.interpolate({
                inputRange: [0, 1],
                outputRange: [0.9, 1],
              }),
            },
          ],
        },
      ]}
    >
      <CallerCard
        result={result}
        warning={callWarningFor(result, isUnverified)}
        onClose={() => CallCardModule.hide()}
      />
    </Animated.View>
  ) : null;
};

export default CallCard;

const styles = StyleSheet.create({
  space: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
});
