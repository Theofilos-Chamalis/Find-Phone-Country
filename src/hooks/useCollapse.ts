import {useRef, useState} from 'react';
import {useAnimatedValue, type LayoutChangeEvent} from 'react-native';

import {timing} from '../lib/motion';

const COLLAPSE_MS = 220;

export const useCollapse = (onCollapsed: () => void) => {
  const height = useRef(0);
  const remaining = useAnimatedValue(1);
  const [from, setFrom] = useState<number>();

  const collapse = () => {
    setFrom(height.current);
    timing(remaining, 0, {
      duration: COLLAPSE_MS,
      useNativeDriver: false,
    }).start(onCollapsed);
  };

  return {
    collapse,
    onLayout: ({nativeEvent}: LayoutChangeEvent) => {
      height.current = nativeEvent.layout.height;
    },
    style: from !== undefined && {
      opacity: remaining,
      height: remaining.interpolate({
        inputRange: [0, 1],
        outputRange: [0, from],
      }),
    },
  };
};
