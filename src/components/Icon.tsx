import React from 'react';
import {I18nManager, Image, StyleSheet} from 'react-native';

export type IconName =
  | 'arrow_up_right'
  | 'bell_off'
  | 'check'
  | 'chevron_down'
  | 'chevron_right'
  | 'circle_alert'
  | 'clipboard_paste'
  | 'code'
  | 'contact_round'
  | 'copy'
  | 'globe'
  | 'history'
  | 'info'
  | 'lock'
  | 'mail'
  | 'map'
  | 'megaphone'
  | 'message_circle'
  | 'message_square'
  | 'moon'
  | 'phone'
  | 'phone_incoming'
  | 'phone_missed'
  | 'plus'
  | 'search'
  | 'settings'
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
