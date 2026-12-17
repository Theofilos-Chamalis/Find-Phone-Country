import React from 'react';

import {
  useContactCalls,
  type ContactCallsStatus,
} from '../hooks/useContactCalls';
import {strings} from '../i18n';
import {RowIcon, SwitchRow} from './Row';

const BODIES: Record<ContactCallsStatus, string> = {
  off: strings.contactCallsOff,
  blocked: strings.contactCallsBlocked,
  on: strings.contactCallsOn,
};

export const ContactCalls = () => {
  const {status, change} = useContactCalls();
  return (
    <SwitchRow
      leading={<RowIcon name="contact_round" />}
      title={strings.contactCalls}
      body={BODIES[status]}
      isOn={status === 'on'}
      onPress={change}
    />
  );
};
