import React from 'react';
import {Image} from 'react-native';

export type IconName =
  | 'arrow_up_right'
  | 'check'
  | 'chevron_down'
  | 'circle_alert'
  | 'clipboard_paste'
  | 'contact_round'
  | 'copy'
  | 'info'
  | 'map'
  | 'message_circle'
  | 'message_square'
  | 'moon'
  | 'phone'
  | 'search'
  | 'sun'
  | 'triangle_alert'
  | 'x';

type Props = {
  name: IconName;
  color: string;
  size?: number;
};

export const Icon = ({name, color, size = 22}: Props) => (
  <Image
    source={{uri: `ic_${name}`}}
    tintColor={color}
    style={{width: size, height: size}}
    fadeDuration={0}
    accessible={false}
  />
);
