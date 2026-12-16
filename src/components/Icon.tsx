import React from 'react';
import {Image} from 'react-native';

export type IconName =
  | 'arrow_up_right'
  | 'check'
  | 'chevron_down'
  | 'circle_alert'
  | 'clipboard_paste'
  | 'clock'
  | 'code_xml'
  | 'contact_round'
  | 'copy'
  | 'database'
  | 'info'
  | 'mail'
  | 'message_square'
  | 'moon'
  | 'phone'
  | 'phone_incoming'
  | 'radio_tower'
  | 'search'
  | 'shield_check'
  | 'text_select'
  | 'trash'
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
