import React from 'react';

import {
  useContactCalls,
  type ContactCallsStatus,
} from '../hooks/useContactCalls';
import {strings} from '../i18n';
import {SwitchRow} from './SettingRow';

const BODIES: Record<ContactCallsStatus, string> = {
  off: strings.contactCallsOff,
  blocked: strings.contactCallsBlocked,
  on: strings.contactCallsOn,
};

export const ContactCalls = () => {
  const {status, change} = useContactCalls();
  return (
    <SwitchRow
      title={strings.contactCalls}
      body={BODIES[status]}
      isOn={status === 'on'}
      onPress={change}
    />
  );
};
