import React, {useEffect} from 'react';
import {
  Animated,
  Easing,
  I18nManager,
  Image,
  StyleSheet,
  useAnimatedValue,
  View,
} from 'react-native';

import map from '../data/map.json';
import {repeat, timing} from '../lib/motion';
import {pinColors} from '../theme';
import {Appear} from './Appear';

type Props = {
  country: string | undefined;
  width: number;
  height: number;
  focus: {end: number; top: number};
  color: string;
};

const WORLD_WIDTH = 1200;
const WORLD_HEIGHT = WORLD_WIDTH * map.ratio;
const FLIGHT_MS = 900;
const LANDED_AFTER_MS = 520;
const PULSE_MS = 1500;
const PULSES = 3;

const points: Partial<Record<string, number[]>> = map.points;

const Pin = () => {
  const pulse = useAnimatedValue(0);

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.delay(LANDED_AFTER_MS),
      repeat(timing(pulse, 1, {duration: PULSE_MS}), PULSES),
    ]);
    animation.start();
    return () => animation.stop();
  }, [pulse]);

  return (
    <>
      <Animated.View
        style={[
          styles.pulse,
          {
            opacity: pulse.interpolate({
              inputRange: [0, 0.01, 1],
              outputRange: [0, 0.8, 0],
            }),
            transform: [
              {
                scale: pulse.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.4, 1],
                }),
              },
            ],
          },
        ]}
      />
      <Appear kind="pop" delay={LANDED_AFTER_MS} style={styles.pin} />
    </>
  );
};

export const WorldMap = ({country, width, height, focus, color}: Props) => {
  const point = country ? points[country] : undefined;
  const left = I18nManager.isRTL ? focus.end : width - focus.end;
  const wholeScale = width / WORLD_WIDTH;
  const [x, y, scale] = point
    ? [left - point[0] * WORLD_WIDTH, focus.top - point[1] * WORLD_HEIGHT, 1]
    : [0, (height - WORLD_HEIGHT * wholeScale) / 2, wholeScale];
  const cameraX = useAnimatedValue(x);
  const cameraY = useAnimatedValue(y);
  const cameraScale = useAnimatedValue(scale);

  useEffect(() => {
    const options = {
      duration: FLIGHT_MS,
      easing: Easing.inOut(Easing.cubic),
    };
    const flight = Animated.parallel([
      timing(cameraX, x, options),
      timing(cameraY, y, options),
      timing(cameraScale, scale, options),
    ]);
    flight.start();
    return () => flight.stop();
  }, [cameraX, cameraY, cameraScale, x, y, scale]);

  return (
    <View
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
      style={styles.view}
    >
      <Animated.View
        style={[
          styles.world,
          {
            transform: [
              {translateX: cameraX},
              {translateY: cameraY},
              {scale: cameraScale},
            ],
          },
        ]}
      >
        <Image
          source={{uri: 'world_map'}}
          tintColor={color}
          fadeDuration={0}
          style={styles.image}
        />
      </Animated.View>
      {point && (
        <View style={[styles.focus, {left, top: focus.top}]}>
          <Pin key={country} />
        </View>
      )}
    </View>
  );
};

const PIN = 18;
const PULSE = 72;

const styles = StyleSheet.create({
  view: {
    position: 'absolute',
    inset: 0,
    direction: 'ltr',
    overflow: 'hidden',
  },
  world: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT,
    transformOrigin: '0 0',
  },
  image: {
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT,
  },
  focus: {
    position: 'absolute',
  },
  pin: {
    position: 'absolute',
    left: -PIN / 2,
    top: -PIN / 2,
    width: PIN,
    height: PIN,
    borderWidth: 4,
    borderRadius: PIN / 2,
    borderColor: pinColors.ring,
    backgroundColor: pinColors.centre,
    elevation: 4,
  },
  pulse: {
    position: 'absolute',
    left: -PULSE / 2,
    top: -PULSE / 2,
    width: PULSE,
    height: PULSE,
    borderWidth: 3,
    borderRadius: PULSE / 2,
    borderColor: pinColors.ring,
  },
});
