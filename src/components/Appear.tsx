import React, {useEffect, type ReactNode} from 'react';
import {
  Animated,
  useAnimatedValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import {spring, timing} from '../lib/motion';

type Entrance = {
  animate: (
    shown: Animated.Value,
    delay: number,
  ) => Animated.CompositeAnimation;
  transform: (
    shown: Animated.Value,
  ) => Animated.WithAnimatedValue<ViewStyle>['transform'];
};

const between = (shown: Animated.Value, from: number, to: number) =>
  shown.interpolate({inputRange: [0, 1], outputRange: [from, to]});

const ENTRANCES = {
  rise: {
    animate: (shown, delay) => timing(shown, 1, {duration: 380, delay}),
    transform: shown => [{translateY: between(shown, 16, 0)}],
  },
  grow: {
    animate: (shown, delay) => timing(shown, 1, {duration: 420, delay}),
    transform: shown => [{scaleX: between(shown, 0, 1)}],
  },
  pop: {
    animate: (shown, delay) => spring(shown, 1, delay),
    transform: shown => [{scale: between(shown, 0.4, 1)}],
  },
  drop: {
    animate: (shown, delay) => spring(shown, 1, delay),
    transform: shown => [
      {translateY: between(shown, -28, 0)},
      {scale: between(shown, 0.9, 1)},
    ],
  },
} satisfies Record<string, Entrance>;

type Props = {
  kind?: keyof typeof ENTRANCES;
  delay?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export const Appear = ({kind = 'rise', delay = 0, style, children}: Props) => {
  const shown = useAnimatedValue(0);

  useEffect(() => {
    const animation = ENTRANCES[kind].animate(shown, delay);
    animation.start();
    return () => animation.stop();
  }, [shown, kind, delay]);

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
          transform: ENTRANCES[kind].transform(shown),
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};
