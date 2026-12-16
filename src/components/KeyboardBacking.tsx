import React from 'react';
import {StyleSheet} from 'react-native';

import NativeKeyboardBacking from '../native/KeyboardBackingNativeComponent';

export const KeyboardBacking = () => (
  <NativeKeyboardBacking pointerEvents="none" style={styles.strip} />
);

const styles = StyleSheet.create({
  strip: {
    position: 'absolute',
    start: 0,
    end: 0,
    bottom: 0,
    height: 8,
  },
});
