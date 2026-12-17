import {joinDetails, joinPlaces, strings} from '../i18n';
import CallCard from '../native/NativeCallCard';
import {rememberCall} from './historyStore';
import {loadHomeCountry} from './homeCountry';
import {lookup, type Lookup} from './lookup';
import {isUnwanted, loadSilenceRules} from './silence';
import {callWarningFor, type Warning} from './warnings';
import {WARNING_TEXTS} from './warningTexts';

type Outcome = 'saved' | 'silenced' | 'ringing';

const describeMissedCall = (
  number: string,
  {area, country, international}: Lookup,
  warning: Warning | undefined,
) => {
  const place = joinPlaces(area, country?.name);
  CallCard.describeCall(
    number,
    place ? strings.missedCallFrom(place) : strings.missedCall,
    joinDetails(warning && WARNING_TEXTS[warning].title, international),
  );
};

export const screenCall = async (
  number: string,
  isUnverified: boolean,
): Promise<boolean> => {
  const home = await loadHomeCountry();
  const result = lookup(number, home);
  if (!result || result.status === 'incomplete') {
    await CallCard.screenCall(number, false);
    return false;
  }
  const warning = callWarningFor(result, home, isUnverified);
  const outcome = (await CallCard.screenCall(
    number,
    isUnwanted(result, warning, loadSilenceRules()),
  )) as Outcome;
  const isSilenced = outcome === 'silenced';
  if (outcome !== 'saved') {
    describeMissedCall(number, result, warning);
    await rememberCall({number: result.e164, warning, isSilenced});
  }
  return isSilenced;
};
