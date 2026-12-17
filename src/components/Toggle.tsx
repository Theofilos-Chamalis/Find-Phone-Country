import React, {useEffect} from 'react';
import {
  Animated,
  I18nManager,
  StyleSheet,
  useAnimatedValue,
  View,
} from 'react-native';

import {spring} from '../lib/motion';
import {useTheme} from '../theme';
import {Icon} from './Icon';

const WIDTH = 52;
const HEIGHT = 32;
const THUMB = 26;
const PADDING = (HEIGHT - THUMB) / 2;
const TRAVEL = (WIDTH - THUMB - 2 * PADDING) * (I18nManager.isRTL ? -1 : 1);

export const Toggle = ({isOn}: {isOn: boolean}) => {
  const theme = useTheme();
  const progress = useAnimatedValue(isOn ? 1 : 0);

  useEffect(() => {
    const animation = spring(progress, isOn ? 1 : 0);
    animation.start();
    return () => animation.stop();
  }, [progress, isOn]);

  const shown = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
      style={[styles.track, {backgroundColor: theme.trackOff}]}
    >
      <Animated.View
        style={[styles.fill, {backgroundColor: theme.trackOn, opacity: shown}]}
      />
      <Animated.View
        style={[
          styles.thumb,
          {
            backgroundColor: theme.thumb,
            transform: [
              {
                translateX: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, TRAVEL],
                }),
              },
            ],
          },
        ]}
      >
        <Animated.View style={{opacity: shown, transform: [{scale: shown}]}}>
          <Icon name="check" color={theme.trackOn} size={16} />
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    width: WIDTH,
    height: HEIGHT,
    padding: PADDING,
    borderRadius: HEIGHT / 2,
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    inset: 0,
  },
  thumb: {
    width: THUMB,
    height: THUMB,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: THUMB / 2,
  },
});
