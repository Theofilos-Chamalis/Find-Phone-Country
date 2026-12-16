import type {Lookup} from './lookup';

export type LinkAction = 'call' | 'message' | 'search';

const URLS: Record<LinkAction, (result: Lookup) => string> = {
  call: ({e164}) => `tel:${e164}`,
  message: ({e164}) => `sms:${e164}`,
  search: ({e164, national}) =>
    `https://www.google.com/search?q=${encodeURIComponent(
      `"${e164}" OR "${national}"`,
    )}`,
};

export const linkFor = (action: LinkAction, result: Lookup): string =>
  URLS[action](result);

export const numberFromLink = (
  url: string | null | undefined,
): string | undefined => {
  const value = url?.match(/^findphonecountry:\/\/lookup\?number=(.*)$/)?.[1];
  return value && decodeURIComponent(value);
};
