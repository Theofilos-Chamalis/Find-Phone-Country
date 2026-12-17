import {useState} from 'react';
import {AccessibilityInfo, Linking, ToastAndroid} from 'react-native';

import {strings} from '../i18n';
import {openChat, type ChatApp} from '../lib/chatApps';
import {linkFor, type LinkAction} from '../lib/links';
import type {Lookup} from '../lib/lookup';
import PhoneTools from '../native/NativePhoneTools';
import {useAfter} from './useAfter';

const COPIED_MS = 2000;

export const useNumberActions = (tell: (message: string) => void) => {
  const [copied, setCopied] = useState<string>();

  useAfter(COPIED_MS, copied, () => setCopied(undefined));

  return {
    copied,
    copy: ({e164, international}: Lookup) => {
      PhoneTools.writeClipboard(international);
      setCopied(e164);
      AccessibilityInfo.announceForAccessibility(strings.copied);
    },
    open: async (action: LinkAction, found: Lookup) => {
      try {
        await Linking.openURL(linkFor(action, found));
      } catch {
        tell(strings.noApp);
      }
    },
    chatIn: (app: ChatApp, found: Lookup) => {
      if (!openChat(app, found)) {
        tell(strings.noApp);
      } else if (app.needsPaste) {
        ToastAndroid.show(strings.numberCopied(app.name), ToastAndroid.LONG);
      }
    },
  };
};
