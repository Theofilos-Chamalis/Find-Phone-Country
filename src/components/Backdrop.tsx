import React, {useEffect} from 'react';
import {Animated, StyleSheet, useAnimatedValue} from 'react-native';

import {timing} from '../lib/motion';
import {useTheme} from '../theme';

type Props = {
  height: number;
  stretchedTo: number;
};

const STRETCH_MS = 360;

export const Backdrop = ({height, stretchedTo}: Props) => {
  const theme = useTheme();
  const scaleY = useAnimatedValue(1);

  useEffect(() => {
    const animation = timing(scaleY, stretchedTo / height, {
      duration: STRETCH_MS,
    });
    animation.start();
    return () => animation.stop();
  }, [scaleY, stretchedTo, height]);

  return (
    <Animated.View
      style={[
        styles.backdrop,
        {height, backgroundImage: theme.hero, transform: [{scaleY}]},
      ]}
    />
  );
};

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    start: 0,
    end: 0,
    transformOrigin: 'top',
  },
});
