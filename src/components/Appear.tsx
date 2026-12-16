import React, {useEffect, type ReactNode} from 'react';
import {
  Animated,
  useAnimatedValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import {spring, timing} from '../lib/motion';

type Props = {
  kind?: 'rise' | 'pop';
  order?: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

const RISE_MS = 380;
const STEP_MS = 45;
const DISTANCE = 16;

export const Appear = ({kind = 'rise', order = 0, style, children}: Props) => {
  const shown = useAnimatedValue(0);

  useEffect(() => {
    const delay = order * STEP_MS;
    const animation =
      kind === 'pop'
        ? spring(shown, 1, delay)
        : timing(shown, 1, {duration: RISE_MS, delay});
    animation.start();
    return () => animation.stop();
  }, [shown, kind, order]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: shown.interpolate({
            inputRange: [0, 0.6],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          }),
          transform: [
            kind === 'pop'
              ? {
                  scale: shown.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.4, 1],
                  }),
                }
              : {
                  translateY: shown.interpolate({
                    inputRange: [0, 1],
                    outputRange: [DISTANCE, 0],
                  }),
                },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};
