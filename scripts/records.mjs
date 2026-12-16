const OFFSET_WIDTH = 4;

const splitFields = (line, separator) =>
  [
    ...line.matchAll(
      new RegExp(`("[^"]*"|[^${separator}]*)(?:${separator}|$)`, 'g'),
    ),
  ].map(([, field]) => field.replaceAll('"', '').trim());

export const readTable = (text, separator = ',') => {
  const [header, ...lines] = text.split(/\r?\n/).filter(line => line.trim());
  const names = splitFields(header, separator);
  return lines.map(line => {
    const fields = splitFields(line, separator);
    return Object.fromEntries(
      names.map((name, at) => [name, fields[at] ?? '']),
    );
  });
};

const dropRedundant = entries => {
  const all = new Map(entries);
  return entries.filter(([prefix, name]) => {
    for (let n = prefix.length - 1; n > 0; n--) {
      const parent = all.get(prefix.slice(0, n));
      if (parent !== undefined) {
        return parent !== name;
      }
    }
    return name !== '';
  });
};

export const pack = (entries, skip = 0) => {
  const kept = dropRedundant(entries);
  if (!kept.length) {
    return undefined;
  }
  let names = '';
  const offsets = new Map();
  for (const name of [...new Set(kept.map(entry => entry[1]))].sort()) {
    offsets.set(name, names.length.toString(36).padStart(OFFSET_WIDTH, '0'));
    names += `${name}\n`;
  }
  const byLength = {};
  for (const [prefix, name] of kept.sort(([a], [b]) => (a < b ? -1 : 1))) {
    const digits = prefix.slice(skip);
    byLength[digits.length] =
      (byLength[digits.length] ?? '') + digits + offsets.get(name);
  }
  return {names, prefixes: byLength};
};
