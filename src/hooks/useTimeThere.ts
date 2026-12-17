import {joinDetails, strings} from '../i18n';
import {localTime} from '../lib/localTime';
import {useMinute} from './useMinute';

export const useTimeThere = (zones: string[]): string | undefined => {
  const time = localTime(zones, useMinute());
  return (
    time &&
    joinDetails(time.text, time.isNight ? strings.nightThere : undefined)
  );
};
