import React, {useEffect, useState, type ReactNode} from 'react';
import {
  Animated,
  Easing,
  Modal,
  PanResponder,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useAnimatedValue,
  useWindowDimensions,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {strings} from '../i18n';
import {timing} from '../lib/motion';
import {fonts, radii, useTheme} from '../theme';
import {RoundButton} from './RoundButton';

type Props = {
  title?: string;
  visible: boolean;
  onClose: () => void;
  fill?: boolean;
  children: ReactNode;
};

const OPEN_MS = 320;
const CLOSE_MS = 200;
const CLOSE_DISTANCE = 96;
const CLOSE_SPEED = 0.8;
const TALLEST = 0.9;

export const Sheet = ({title, visible, onClose, fill, children}: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const {height} = useWindowDimensions();
  const [mounted, setMounted] = useState(visible);
  const open = useAnimatedValue(0);
  const drag = useAnimatedValue(0);

  if (visible && !mounted) {
    setMounted(true);
  }

  useEffect(() => {
    if (!mounted) {
      return undefined;
    }
    if (visible) {
      drag.setValue(0);
    }
    const animation = timing(open, visible ? 1 : 0, {
      duration: visible ? OPEN_MS : CLOSE_MS,
      easing: visible ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
    });
    animation.start(({finished}) => {
      if (finished && !visible) {
        setMounted(false);
      }
    });
    return () => animation.stop();
  }, [visible, mounted, open, drag]);

  const responder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, {dy}) => drag.setValue(Math.max(0, dy)),
    onPanResponderRelease: (_, {dy, vy}) => {
      if (dy > CLOSE_DISTANCE || vy > CLOSE_SPEED) {
        onClose();
      } else {
        Animated.spring(drag, {
          toValue: 0,
          bounciness: 0,
          useNativeDriver: true,
        }).start();
      }
    },
  });

  const slide = open.interpolate({
    inputRange: [0, 1],
    outputRange: [height * TALLEST, 0],
  });

  return (
    <Modal
      visible={mounted}
      transparent
      onRequestClose={onClose}
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
    >
      <StatusBar barStyle="light-content" />
      <Animated.View style={[styles.scrim, {opacity: open}]}>
        <Pressable
          importantForAccessibility="no"
          onPress={onClose}
          style={styles.fill}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.sheet,
          {
            backgroundColor: theme.sheet,
            maxHeight: height * TALLEST,
            paddingBottom: fill ? 0 : insets.bottom + 16,
            transform: [{translateY: Animated.add(slide, drag)}],
          },
          fill && {height: height * TALLEST},
        ]}
      >
        <View {...responder.panHandlers}>
          <View style={[styles.handle, {backgroundColor: theme.handle}]} />
          {title && (
            <View style={styles.header}>
              <Text
                accessibilityRole="header"
                style={[styles.title, {color: theme.ink}]}
              >
                {title}
              </Text>
              <RoundButton
                icon="x"
                label={strings.close}
                onPress={onClose}
                color={theme.muted}
                size={36}
                iconSize={18}
                style={{backgroundColor: theme.inset}}
              />
            </View>
          )}
        </View>
        {children}
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  scrim: {
    position: 'absolute',
    inset: 0,
    backgroundColor: '#000000A6',
  },
  sheet: {
    position: 'absolute',
    start: 0,
    end: 0,
    bottom: 0,
    width: '100%',
    maxWidth: 600,
    marginHorizontal: 'auto',
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    overflow: 'hidden',
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    marginTop: 11,
    marginBottom: 12,
    borderRadius: 2.5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingStart: 20,
    paddingEnd: 16,
    paddingBottom: 12,
  },
  title: {
    flex: 1,
    ...fonts.bold,
    fontSize: 24,
    lineHeight: 32,
  },
});
