import React from 'react';
import { Image } from 'react-native';

export type IconName =
  | 'chevron_down'
  | 'clipboard_paste'
  | 'contact_round'
  | 'copy'
  | 'info'
  | 'message_square'
  | 'phone'
  | 'search'
  | 'x';

type Props = {
  name: IconName;
  color: string;
  size?: number;
};

export const Icon = ({ name, color, size = 22 }: Props) => (
  <Image
    source={{ uri: `ic_${name}` }}
    tintColor={color}
    style={{ width: size, height: size }}
    fadeDuration={0}
    accessible={false}
  />
);
