import React from 'react';
import {I18nManager, Image, StyleSheet} from 'react-native';

export type IconName =
  | 'arrow_up_right'
  | 'check'
  | 'chevron_down'
  | 'chevron_right'
  | 'circle_alert'
  | 'clipboard_paste'
  | 'contact_round'
  | 'copy'
  | 'globe'
  | 'history'
  | 'info'
  | 'lock'
  | 'map'
  | 'message_circle'
  | 'message_square'
  | 'moon'
  | 'phone'
  | 'search'
  | 'shield_alert'
  | 'sun'
  | 'triangle_alert'
  | 'wifi_off'
  | 'x';

type Props = {
  name: IconName;
  color: string;
  size?: number;
  mirrors?: boolean;
};

export const Icon = ({name, color, size = 22, mirrors}: Props) => (
  <Image
    source={{uri: `ic_${name}`}}
    tintColor={color}
    style={[
      {width: size, height: size},
      mirrors && I18nManager.isRTL && styles.mirrored,
    ]}
    fadeDuration={0}
    accessible={false}
  />
);

const styles = StyleSheet.create({
  mirrored: {
    transform: [{scaleX: -1}],
  },
});
