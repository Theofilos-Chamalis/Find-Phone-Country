import React from 'react';

import {useMissedCalls} from '../hooks/useMissedCalls';
import {strings} from '../i18n';
import {SwitchRow} from './SettingRow';

export const MissedCalls = () => {
  const {status, change} = useMissedCalls();
  return status === 'unsupported' ? null : (
    <SwitchRow
      title={strings.missedCalls}
      body={
        status === 'blocked'
          ? strings.missedCallsBlocked
          : strings.missedCallsBody
      }
      isOn={status === 'on'}
      onPress={change}
    />
  );
};
