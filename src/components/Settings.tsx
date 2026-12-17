import React, {useState} from 'react';

import type {CallCardStatus} from '../hooks/useCallCard';
import type {SheetName} from '../hooks/useSheets';
import {strings} from '../i18n';
import {
  loadSilenceRules,
  saveSilenceRules,
  type SilenceRules,
} from '../lib/silence';
import {AboutSheet} from './AboutSheet';
import {CallCardSheet} from './CallCardSheet';
import {CountrySheet} from './CountrySheet';
import {SettingsSheet} from './SettingsSheet';
import {SilenceSheet} from './SilenceSheet';

type Props = {
  sheet: SheetName | undefined;
  callCardStatus: CallCardStatus;
  onTurnOnCallCard: () => Promise<CallCardStatus>;
  onOpen: (sheet: SheetName) => void;
  onBack: () => void;
};

export const Settings = ({
  sheet,
  callCardStatus,
  onTurnOnCallCard,
  onOpen,
  onBack,
}: Props) => {
  const [rules, setRules] = useState(loadSilenceRules);

  const changeRules = (next: SilenceRules) => {
    setRules(next);
    saveSilenceRules(next);
  };

  const addCountry = (id: string) => {
    changeRules({...rules, countries: [...new Set([...rules.countries, id])]});
    onBack();
  };

  return (
    <>
      <SettingsSheet
        visible={sheet === 'settings'}
        callCardStatus={callCardStatus}
        rules={rules}
        onOpen={onOpen}
        onClose={onBack}
      />
      <CallCardSheet
        visible={sheet === 'callCard'}
        status={callCardStatus}
        onTurnOn={onTurnOnCallCard}
        onClose={onBack}
      />
      <SilenceSheet
        visible={sheet === 'silence'}
        rules={rules}
        onChange={changeRules}
        onAddCountry={() => onOpen('silenceCountry')}
        onClose={onBack}
      />
      <CountrySheet
        title={strings.addCountry}
        visible={sheet === 'silenceCountry'}
        onSelect={addCountry}
        onClose={onBack}
      />
      <AboutSheet visible={sheet === 'about'} onClose={onBack} />
    </>
  );
};
