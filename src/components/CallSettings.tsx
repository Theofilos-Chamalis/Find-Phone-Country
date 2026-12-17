import React, {useState} from 'react';

import type {CallCardStatus} from '../hooks/useCallCard';
import {strings} from '../i18n';
import {
  isSilencing,
  loadSilenceRules,
  saveSilenceRules,
  type SilenceRules,
} from '../lib/silence';
import {CallCardSheet} from './CallCardSheet';
import {CountrySheet} from './CountrySheet';
import {SilenceSheet} from './SilenceSheet';

type Props = {
  visible: boolean;
  status: CallCardStatus;
  onTurnOn: () => Promise<CallCardStatus>;
  onClose: () => void;
};

export const CallSettings = ({visible, status, onTurnOn, onClose}: Props) => {
  const [page, setPage] = useState<'card' | 'silence' | 'countries'>('card');
  const [rules, setRules] = useState(loadSilenceRules);

  const changeRules = (next: SilenceRules) => {
    setRules(next);
    saveSilenceRules(next);
  };

  const addCountry = (id: string) => {
    changeRules({...rules, countries: [...new Set([...rules.countries, id])]});
    setPage('silence');
  };

  return (
    <>
      <CallCardSheet
        visible={visible && page === 'card'}
        status={status}
        isSilencing={isSilencing(rules)}
        onTurnOn={onTurnOn}
        onSilence={() => setPage('silence')}
        onClose={onClose}
      />
      <SilenceSheet
        visible={visible && page === 'silence'}
        rules={rules}
        onChange={changeRules}
        onAddCountry={() => setPage('countries')}
        onClose={() => setPage('card')}
      />
      <CountrySheet
        title={strings.addCountry}
        visible={visible && page === 'countries'}
        onSelect={addCountry}
        onClose={() => setPage('silence')}
      />
    </>
  );
};
