export type PrefixTable = {
  names: string;
  prefixes: Record<string, string>;
};

export type CodeData = {
  areas?: PrefixTable;
  carriers?: PrefixTable;
};

export type PrefixMatch = {
  prefix: string;
  name: string;
};

const OFFSET_WIDTH = 4;

const nameAt = (names: string, offset: number) =>
  names.slice(offset, names.indexOf('\n', offset));

export const findPrefix = (
  table: PrefixTable | undefined,
  digits: string,
): PrefixMatch | undefined => {
  if (!table) {
    return undefined;
  }
  const lengths = Object.keys(table.prefixes)
    .map(Number)
    .filter(length => length <= digits.length)
    .sort((a, b) => b - a);

  for (const length of lengths) {
    const records = table.prefixes[length];
    const width = length + OFFSET_WIDTH;
    const wanted = digits.slice(0, length);
    let low = 0;
    let high = records.length / width - 1;
    while (low <= high) {
      const middle = Math.floor((low + high) / 2);
      const at = middle * width;
      const found = records.slice(at, at + length);
      if (found === wanted) {
        const offset = parseInt(records.slice(at + length, at + width), 36);
        const name = nameAt(table.names, offset);
        return name ? { prefix: wanted, name } : undefined;
      }
      if (found < wanted) {
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
  }
  return undefined;
};
