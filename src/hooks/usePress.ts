import {useState} from 'react';
import {useAnimatedValue} from 'react-native';

import {spring} from '../lib/motion';

export const usePress = (pressedScale: number) => {
  const scale = useAnimatedValue(1);
  const [isPressed, setIsPressed] = useState(false);

  const press = (pressed: boolean) => {
    setIsPressed(pressed);
    spring(scale, pressed ? pressedScale : 1).start();
  };

  return {
    isPressed,
    scaling: {transform: [{scale}]},
    handlers: {
      onPressIn: () => press(true),
      onPressOut: () => press(false),
    },
  };
};
