import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

const source = process.argv[2];
if (!source || !existsSync(join(source, 'resources/PhoneNumberMetadata.xml'))) {
  console.error(
    'Usage: npm run data -- <path to a google/libphonenumber checkout>',
  );
  process.exit(1);
}

const resources = join(source, 'resources');
const out = new URL('../src/data/', import.meta.url).pathname;
const OFFSET_WIDTH = 4;

const readPrefixes = file =>
  readFileSync(file, 'utf8')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#'))
    .map(line => {
      const at = line.indexOf('|');
      return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
    })
    .filter(([prefix]) => /^\d+$/.test(prefix));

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

const pack = (entries, skip) => {
  const kept = dropRedundant(entries);
  if (!kept.length) {
    return undefined;
  }
  let names = '';
  const offsets = new Map();
  for (const name of [...new Set(kept.map(([, name]) => name))].sort()) {
    offsets.set(name, names.length.toString(36).padStart(OFFSET_WIDTH, '0'));
    names += `${name}\n`;
  }
  const byLength = {};
  for (const [prefix, name] of kept.sort(([a], [b]) => (a < b ? -1 : 1))) {
    const digits = prefix.slice(skip);
    byLength[digits.length] =
      (byLength[digits.length] ?? '') + digits + offsets.get(name);
  }
  return { names, prefixes: byLength };
};

const readFolder = folder => {
  const result = {};
  for (const file of readdirSync(join(resources, folder))) {
    if (file.endsWith('.txt')) {
      result[file.slice(0, -4)] = readPrefixes(join(resources, folder, file));
    }
  }
  return result;
};

const areas = readFolder('geocoding/en');
const carriers = readFolder('carrier/en');

rmSync(join(out, 'codes'), { recursive: true, force: true });
mkdirSync(join(out, 'codes'), { recursive: true });

const codes = [
  ...new Set([...Object.keys(areas), ...Object.keys(carriers)]),
].sort((a, b) => a - b);
for (const code of codes) {
  const data = {
    areas: pack(areas[code] ?? [], code.length),
    carriers: pack(carriers[code] ?? [], code.length),
  };
  writeFileSync(
    join(out, 'codes', `${code}.json`),
    `${JSON.stringify(data)}\n`,
  );
}
writeFileSync(
  join(out, 'codes', 'index.ts'),
  `import type {CodeData} from '../../lib/prefixes';\n\ndeclare const require: (path: string) => CodeData;\n\nexport const codes: Record<string, () => CodeData> = {\n${codes
    .map(code => `  ${code}: () => require('./${code}.json'),`)
    .join('\n')}\n};\n`,
);

writeFileSync(
  join(out, 'timezones.json'),
  `${JSON.stringify(
    pack(readPrefixes(join(resources, 'timezones/map_data.txt')), 0),
  )}\n`,
);

const xml = readFileSync(join(resources, 'PhoneNumberMetadata.xml'), 'utf8');
const displayNames = new Intl.DisplayNames('en', { type: 'region' });
const countries = {};
for (const [tag] of xml.matchAll(/<territory\b[^>]*>/g)) {
  const id = tag.match(/\bid="([A-Z]{2})"/)?.[1];
  const code = tag.match(/countryCode="(\d+)"/)?.[1];
  if (id && code) {
    countries[id] = {
      name: displayNames.of(id).replace(' SAR China', ''),
      code,
      portable: /mobileNumberPortableRegion="true"/.test(tag),
    };
  }
}
writeFileSync(join(out, 'countries.json'), `${JSON.stringify(countries)}\n`);
console.log(
  `${codes.length} calling codes, ${Object.keys(countries).length} countries`,
);
