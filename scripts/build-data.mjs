import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import {join} from 'node:path';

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
const LANGUAGES = ['ar', 'de', 'es', 'fr', 'hi', 'id', 'pt', 'ru', 'tr'];
const CORRECTIONS = {
  ru: {7495: 'г. Москва', 7496: 'Московская обл.'},
};
const SHORT_NAMES = new Set(['HK', 'MO', 'PS']);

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

const readFolder = folder => {
  const result = {};
  if (!existsSync(join(resources, folder))) {
    return result;
  }
  for (const file of readdirSync(join(resources, folder))) {
    if (file.endsWith('.txt')) {
      result[file.slice(0, -4)] = readPrefixes(join(resources, folder, file));
    }
  }
  return result;
};

const areas = readFolder('geocoding/en');
const carriers = readFolder('carrier/en');

rmSync(join(out, 'codes'), {recursive: true, force: true});
mkdirSync(join(out, 'codes'), {recursive: true});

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
const countryNamer = language => {
  const long = new Intl.DisplayNames(language, {type: 'region'});
  const short = new Intl.DisplayNames(language, {
    type: 'region',
    style: 'short',
  });
  return id => (SHORT_NAMES.has(id) ? short : long).of(id);
};
const sortedByName = (language, entries, nameOf) => {
  const {compare} = new Intl.Collator(language);
  return Object.fromEntries(
    entries.sort(([, a], [, b]) => compare(nameOf(a), nameOf(b))),
  );
};
const englishName = countryNamer('en');
const countries = {};
for (const [tag] of xml.matchAll(/<territory\b[^>]*>/g)) {
  const id = tag.match(/\bid="([A-Z]{2})"/)?.[1];
  const code = tag.match(/countryCode="(\d+)"/)?.[1];
  if (id && code) {
    countries[id] = {
      name: englishName(id),
      code,
      portable: /mobileNumberPortableRegion="true"/.test(tag),
      ...(/mainCountryForCode="true"/.test(tag) && {main: true}),
    };
  }
}
writeFileSync(
  join(out, 'countries.json'),
  `${JSON.stringify(
    sortedByName('en', Object.entries(countries), ({name}) => name),
  )}\n`,
);

rmSync(join(out, 'names'), {recursive: true, force: true});
for (const language of LANGUAGES) {
  const folder = join(out, 'names', language);
  const nameOf = countryNamer(language);
  mkdirSync(folder, {recursive: true});
  writeFileSync(
    join(folder, 'countries.json'),
    `${JSON.stringify(
      sortedByName(
        language,
        Object.keys(countries).map(id => [id, nameOf(id)]),
        name => name,
      ),
    )}\n`,
  );
  const localAreas = Object.entries(readFolder(`geocoding/${language}`))
    .map(([code, entries]) => [
      code,
      pack(
        entries.map(([prefix, name]) => [
          prefix,
          CORRECTIONS[language]?.[prefix] ?? name,
        ]),
        code.length,
      ),
    ])
    .filter(([, table]) => table);
  for (const [code, table] of localAreas) {
    writeFileSync(join(folder, `${code}.json`), `${JSON.stringify(table)}\n`);
  }
  writeFileSync(
    join(folder, 'index.ts'),
    `import type {LocalNames} from '..';\n\ndeclare const require: (path: string) => never;\n\nexport const names: LocalNames = {\n  countries: () => require('./countries.json'),\n  areas: {\n${localAreas
      .map(([code]) => `    ${code}: () => require('./${code}.json'),`)
      .join('\n')}\n  },\n};\n`,
  );
}
writeFileSync(
  join(out, 'names', 'index.ts'),
  `import type {PrefixTable} from '../../lib/prefixes';\n${LANGUAGES.map(
    language => `import {names as ${language}} from './${language}';`,
  ).join(
    '\n',
  )}\n\nexport type LocalNames = {\n  countries: () => Record<string, string>;\n  areas: Record<string, (() => PrefixTable) | undefined>;\n};\n\nexport const localNames: Record<string, LocalNames | undefined> = {\n${LANGUAGES.map(
    language => `  ${language},`,
  ).join('\n')}\n};\n`,
);

console.log(
  `${codes.length} calling codes, ${Object.keys(countries).length} countries`,
);
