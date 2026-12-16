import React, {useEffect, useEffectEvent} from 'react';
import {Animated, StyleSheet, Text, useAnimatedValue} from 'react-native';

import {fonts, radii, useTheme} from '../theme';
import {Icon} from './Icon';

type Props = {
  text: string;
  bottom: number;
  onDone: () => void;
};

const FADE_MS = 180;
const STAY_MS = 2800;

export const Notice = ({text, bottom, onDone}: Props) => {
  const theme = useTheme();
  const shown = useAnimatedValue(0);
  const finish = useEffectEvent(onDone);

  useEffect(() => {
    const fade = (toValue: number) =>
      Animated.timing(shown, {
        toValue,
        duration: FADE_MS,
        useNativeDriver: true,
      });
    const animation = Animated.sequence([
      fade(1),
      Animated.delay(STAY_MS),
      fade(0),
    ]);
    animation.start(({finished}) => {
      if (finished) {
        finish();
      }
    });
    return () => animation.stop();
  }, [shown]);

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        styles.notice,
        {
          bottom,
          backgroundColor: theme.notice,
          opacity: shown,
          transform: [
            {
              translateY: shown.interpolate({
                inputRange: [0, 1],
                outputRange: [16, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Icon name="circle_alert" color={theme.noticeInk} size={20} />
      <Text style={[styles.text, {color: theme.noticeInk}]}>{text}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  notice: {
    position: 'absolute',
    alignSelf: 'center',
    maxWidth: '92%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: radii.control,
  },
  text: {
    flexShrink: 1,
    ...fonts.medium,
    fontSize: 16,
    lineHeight: 22,
  },
});
