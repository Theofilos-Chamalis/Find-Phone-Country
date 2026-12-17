export const fold = (text: string): string =>
  (/[^ -~]/.test(text)
    ? text.normalize('NFD').replace(/\p{M}/gu, '')
    : text
  ).toLowerCase();
