import {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import {join} from 'node:path';
import {createInterface} from 'node:readline';

const folder = process.argv[2];
if (!folder || !existsSync(join(folder, 'alternateNamesV2.txt'))) {
  console.error(
    'Usage: npm run data:places -- <folder with the files listed in the README>',
  );
  process.exit(1);
}

const data = new URL('../src/data/', import.meta.url).pathname;
const LATIN_LANGUAGES = ['de', 'es', 'fr', 'id', 'pt', 'tr'];
const OWN_SCRIPTS = {
  ar: /^[\p{Script=Arabic}\p{N}\p{P}\p{Zs}]+$/u,
  hi: /^[\p{Script=Devanagari}\p{N}\p{P}\p{Zs}]+$/u,
  ru: /^[\p{Script=Cyrillic}\p{N}\p{P}\p{Zs}]+$/u,
};
const LANGUAGES = [...LATIN_LANGUAGES, ...Object.keys(OWN_SCRIPTS)];
const WIKIDATA = 'https://query.wikidata.org/sparql';
const WIKIDATA_LANGUAGES = [...LANGUAGES, 'pt-br'];
const ITEMS_PER_QUERY = 400;
const ATTEMPTS = 8;
const RETRY_SECONDS = 10;
const SPELLINGS = {
  'Altai Territory': 'Altai Krai',
  CAMP: 'Campeche',
  CHIH: 'Chihuahua',
  'Estado de Mexico': 'México',
  Kharj: 'Al Kharj',
  Madenah: 'Medina',
  Makkah: 'Mecca',
  Qasim: 'Al-Qassim',
  'Ras Alkhaimah': 'Ras al-Khaimah',
};
const MISLEADING = new Set(['East Palestine', 'Washington']);
const WELL_KNOWN = 20;
const KNOWN_ABROAD = 80;
const REGION_WORDS =
  /\b(?:[Rr]egion|Oblast|[Pp]rovince|Territory|Krai|Governorate|[Dd]istrict|State|Local|city)\b/g;
const KIND_WORDS = [
  /^(?:provin[czs]\S*|pr[eéä]fe[ck]tur\S*|d[eé]parta?m\S*|distri\S*|comt[eé]|condado|county|kegubernuran|gouvern\S*|gobernaci[oó]n|v?[oó]blast|r[eé]gi[oóãa]\S*|kabupaten|daerah|estado|[eé]tat|kreis|bezirk|[ck]ant[oó]n|wilayah?|gespanschaft|autonome republik|r[eé]publi\S+ aut\S+nom\S*)\s+(?:(?:del?|du|da|do|des|of)\s+|d['’])?/iu,
  /\s+(?:vilayeti|ili|eyaleti|b[oö]lgesi|rayonu|oblast[ıi]?|prefe[ck]t\S+|province|region|county)$/iu,
  /^(?:مقاطعة|منطقة|بلدية|محافظة|ولاية|إقليم|مدينة)\s+/u,
  /\s+(?:प्रान्त|प्रांत|विभाग|जिला|ज़िला|ज़िला|राज्य|काउंटी|शहर)$/u,
];

const fold = text =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

const splitPlaces = names => names.split(/\s*[,/]\s*| - /);

const readJson = path => JSON.parse(readFileSync(join(data, path), 'utf8'));

const readRows = async (name, onRow) => {
  const input = createReadStream(join(folder, name));
  for await (const line of createInterface({input})) {
    onRow(line.split('\t'));
  }
};

const places = new Map();
const regions = new Map();

const addPlace = (country, name, id) => {
  const key = `${country} ${fold(name)}`;
  places.set(key, (places.get(key) ?? new Set()).add(id));
};

const readCities = async () => {
  const biggest = new Map();
  await readRows('cities500.txt', fields => {
    const [id, name, plainName, others] = fields;
    const country = fields[8];
    const people = Number(fields[14]);
    addPlace(country, name, id);
    addPlace(country, plainName, id);
    for (const other of others.split(',')) {
      const key = `${country} ${fold(other)}`;
      if (
        /^[\p{Script=Latin}\p{P}\p{Zs}]{4,}$/u.test(other) &&
        people >= (biggest.get(key)?.people ?? 0)
      ) {
        biggest.set(key, {id, people});
      }
    }
  });
  return new Map([...biggest].map(([key, {id}]) => [key, [id]]));
};

const readRegions = () =>
  readRows('admin1CodesASCII.txt', ([code, name, plainName, id]) => {
    const country = code.slice(0, 2);
    for (const each of [name, plainName]) {
      addPlace(country, each, id);
      addPlace(country, each.replace(REGION_WORDS, ''), id);
    }
    regions.set(id, country);
  });

const readLinks = async () => {
  const links = new Map();
  await readRows('alternateNamesV2.txt', ([, id, language, name]) => {
    if (language === 'abbr' && regions.has(id)) {
      addPlace(regions.get(id), name, id);
    } else if (language === 'wkdt') {
      links.set(id, name);
    }
  });
  return links;
};

const countriesByCode = Object.groupBy(
  Object.entries(readJson('countries.json')),
  ([, {code}]) => code,
);

const findPlaces = (callingCode, part, otherNames) => {
  const spelling = SPELLINGS[part] ?? part;
  const shorter = spelling.replace(REGION_WORDS, '');
  const find = (table, name) =>
    countriesByCode[callingCode].flatMap(([country]) => [
      ...(table.get(`${country} ${fold(name)}`) ?? []),
    ]);
  const inRegions = shorter === spelling ? [] : find(places, shorter);
  const ids = [
    find(places, spelling),
    inRegions.filter(id => regions.has(id)),
    inRegions,
  ].find(found => found.length > 0);
  return ids
    ? {ids, isMainName: true}
    : {ids: find(otherNames, spelling), isMainName: false};
};

const matchParts = otherNames => {
  const matched = [];
  for (const file of readdirSync(join(data, 'codes'))) {
    const callingCode = file.match(/^(\d+)\.json$/)?.[1];
    const names = callingCode && readJson(`codes/${file}`).areas?.names;
    const parts = new Set((names || '').split('\n').flatMap(splitPlaces));
    for (const part of parts) {
      if (fold(part) && !MISLEADING.has(part)) {
        const found = findPlaces(callingCode, part, otherNames);
        matched.push({callingCode, part, ...found});
      }
    }
  }
  return matched;
};

const readSecondOpinions = async ids => {
  const opinions = {};
  await readRows('alternateNamesV2.txt', ([, id, language, name]) => {
    if (ids.has(id) && LATIN_LANGUAGES.includes(language)) {
      (opinions[`${id} ${language}`] ??= new Set()).add(
        fold(dropKind(tidy(name))),
      );
    }
  });
  return opinions;
};

const wait = seconds =>
  new Promise(resolve => setTimeout(resolve, seconds * 1000));

const askWikidata = async values => {
  const query = `SELECT ?id ?item ?links (LANG(?label) AS ?language) ?label WHERE {
    hint:Query hint:optimizer "None".
    ${values}
    ?item wikibase:sitelinks ?links; rdfs:label ?label.
    FILTER(LANG(?label) IN (${WIKIDATA_LANGUAGES.map(each => `"${each}"`).join(', ')}))
  }`;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const response = await fetch(WIKIDATA, {
      method: 'POST',
      headers: {
        accept: 'application/sparql-results+json',
        'user-agent': 'place-name-build/1.0',
      },
      body: new URLSearchParams({query}),
    });
    const answer = response.ok && (await response.json().catch(() => null));
    if (answer) {
      return answer.results.bindings;
    }
    await wait(Number(response.headers.get('retry-after')) || RETRY_SECONDS);
  }
  throw new Error('Wikidata does not answer');
};

const readSaved = async (name, load) => {
  const file = join(folder, name);
  if (!existsSync(file)) {
    writeFileSync(file, JSON.stringify(await load()));
  }
  return JSON.parse(readFileSync(file, 'utf8'));
};

const readItems = async (all, valuesOf) => {
  const items = {};
  for (let at = 0; at < all.length; at += ITEMS_PER_QUERY) {
    const some = all.slice(at, at + ITEMS_PER_QUERY);
    for (const row of await askWikidata(valuesOf(some))) {
      const item = ((items[row.id.value] ??= {})[row.item.value] ??= {
        links: Number(row.links.value),
        labels: {},
      });
      item.labels[row.language.value] = row.label.value;
    }
  }
  return items;
};

const byId = ids =>
  `VALUES ?id {${ids.map(id => `"${id}"`).join(' ')}} ?item wdt:P1566 ?id.`;

const byLink = links =>
  `VALUES (?id ?item) {${links.map(([id, item]) => `("${id}" wd:${item})`).join(' ')}}`;

const byName = keys =>
  `VALUES (?country ?name) {${keys.map(key => `("${key.slice(0, 2)}" ${JSON.stringify(key.slice(3))}@en)`).join(' ')}}
    ?item rdfs:label ?name; wikibase:sitelinks ?links.
    FILTER(?links >= ${WELL_KNOWN})
    ?item wdt:P1566 []; wdt:P17 ?land.
    ?land wdt:P297 ?country.
    BIND(CONCAT(?country, " ", STR(?name)) AS ?id)`;

const namesOf = ({callingCode, part}) =>
  countriesByCode[callingCode]
    .filter(([, {hasAreaCodes}]) => hasAreaCodes)
    .map(([country]) => `${country} ${part}`);

const itemsOf = (keys, table) =>
  keys.flatMap(key => Object.values(table[key] ?? {}));

const bestOf = items => items.sort((a, b) => b.links - a.links)[0];

const tidy = name =>
  name
    .replace(/\s*\(.*?\)/g, '')
    .replace(/[/,،].*$/, '')
    .trim();

const dropKind = name =>
  KIND_WORDS.reduce((rest, words) => rest.replace(words, ''), name).trim();

const translate = (language, {part, ids, isMainName, best}, opinions) => {
  const {links, labels} = best;
  const label = (language === 'pt' && labels['pt-br']) || labels[language];
  if (!label) {
    return undefined;
  }
  const bare = part.replace(REGION_WORDS, '');
  const name = bare === part ? dropKind(tidy(label)) : tidy(label);
  const script = OWN_SCRIPTS[language];
  if (script) {
    return script.test(name) ? name : undefined;
  }
  const isAgreed = ids.some(id =>
    opinions[`${id} ${language}`]?.has(fold(dropKind(name))),
  );
  const isNew = ![part, bare].map(fold).includes(fold(dropKind(name)));
  return isMainName && links >= KNOWN_ABROAD && isAgreed && isNew
    ? name
    : undefined;
};

const otherNames = await readCities();
await readRegions();
const links = await readLinks();
const parts = matchParts(otherNames);
const ids = [...new Set(parts.flatMap(part => part.ids))];
const opinions = await readSecondOpinions(new Set(ids));
const itemsById = await readSaved('by-id.json', () => readItems(ids, byId));
const itemsByLink = await readSaved('by-link.json', () =>
  readItems(
    ids.filter(id => links.has(id)).map(id => [id, links.get(id)]),
    byLink,
  ),
);
const found = parts.map(part => ({
  ...part,
  items: [...itemsOf(part.ids, itemsById), ...itemsOf(part.ids, itemsByLink)],
}));
const unknown = found.filter(
  ({items}) => !(bestOf(items)?.links >= WELL_KNOWN),
);
const itemsByName = await readSaved('by-name.json', () =>
  readItems([...new Set(unknown.flatMap(namesOf))], byName),
);
const matched = found.flatMap(part => {
  const best = bestOf([...part.items, ...itemsOf(namesOf(part), itemsByName)]);
  return best ? [{...part, best}] : [];
});
console.log(`${matched.length} of ${parts.length} names found`);

const out = join(data, 'places');
mkdirSync(out, {recursive: true});
for (const language of LANGUAGES) {
  const names = {};
  let count = 0;
  for (const match of matched) {
    const name = translate(language, match, opinions);
    if (name) {
      (names[match.callingCode] ??= {})[match.part] = name;
      count += 1;
    }
  }
  writeFileSync(join(out, `${language}.json`), `${JSON.stringify(names)}\n`);
  console.log(`${language}: ${count} names`);
}
writeFileSync(
  join(out, 'index.ts'),
  `type PlaceNames = Record<string, Record<string, string | undefined> | undefined>;\n\ndeclare const require: (path: string) => PlaceNames;\n\nexport const placeNames: Record<string, (() => PlaceNames) | undefined> = {\n${LANGUAGES.map(
    language => `  ${language}: () => require('./${language}.json'),`,
  ).join('\n')}\n};\n`,
);
