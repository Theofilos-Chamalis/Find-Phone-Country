import {AccessibilityInfo, Animated, Easing} from 'react-native';

import {ignoreError} from './ignoreError';

type TimingOptions = {
  duration: number;
  delay?: number;
  easing?: (value: number) => number;
  useNativeDriver?: boolean;
};

let isReduced = false;
const setReduced = (value: boolean) => {
  isReduced = value;
};

AccessibilityInfo.isReduceMotionEnabled().then(setReduced, ignoreError);
AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);

export const timing = (
  value: Animated.Value,
  toValue: number,
  {
    duration,
    delay = 0,
    easing = Easing.out(Easing.cubic),
    useNativeDriver = true,
  }: TimingOptions,
) =>
  Animated.timing(value, {
    toValue,
    duration: isReduced ? 0 : duration,
    delay: isReduced ? 0 : delay,
    easing,
    useNativeDriver,
  });

export const spring = (value: Animated.Value, toValue: number, delay = 0) =>
  isReduced
    ? timing(value, toValue, {duration: 0})
    : Animated.spring(value, {
        toValue,
        delay,
        stiffness: 260,
        damping: 17,
        mass: 0.9,
        useNativeDriver: true,
      });

export const repeat = (animation: Animated.CompositeAnimation, times: number) =>
  Animated.loop(animation, {iterations: isReduced ? 1 : times});
