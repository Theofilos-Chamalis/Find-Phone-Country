import React, {useEffect} from 'react';
import {Animated, Easing, StyleSheet, useAnimatedValue} from 'react-native';

import {CallerCard} from './components/CallerCard';
import {useHomeCountry} from './hooks/useHomeCountry';
import {lookup} from './lib/lookup';
import {callWarningFor} from './lib/warnings';
import CallCardModule from './native/NativeCallCard';

type Props = {
  number: string;
  isUnverified: boolean;
};

const ENTER_MS = 260;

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
    Animated.timing(entered, {
      toValue: 1,
      duration: ENTER_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [entered, isUnknown]);

  return result ? (
    <Animated.View
      style={[
        styles.space,
        {
          opacity: entered,
          transform: [
            {
              scale: entered.interpolate({
                inputRange: [0, 1],
                outputRange: [0.92, 1],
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
