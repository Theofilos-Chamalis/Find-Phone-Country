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

export type AppLink =
  {page: 'lookup'; text: string} | {page: 'paste'} | {page: 'codes'};

export const readAppLink = (
  url: string | null | undefined,
): AppLink | undefined => {
  const [, page, text] =
    url?.match(/^findphonecountry:\/\/(\w+)(?:\?number=(.*))?$/) ?? [];
  if (page === 'lookup' && text) {
    return {page, text: decodeURIComponent(text)};
  }
  return page === 'paste' || page === 'codes' ? {page} : undefined;
};
