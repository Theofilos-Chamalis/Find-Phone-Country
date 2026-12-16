import {existsSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

import {pack, readTable} from './records.mjs';

const folder = process.argv[2];
if (!folder || !existsSync(folder)) {
  console.error(
    'Usage: npm run data:renters -- <folder with the files listed in the README>',
  );
  process.exit(1);
}

const RENTERS = JSON.parse(
  readFileSync(new URL('../src/lib/numberRenters.json', import.meta.url)),
);
const ARCEP_CODES = {
  DIDW: 'DIDWW',
  IOVO: 'Iovox',
  ONOF: 'Onoff',
  TEIR: 'Telnyx',
  TWIL: 'Twilio',
  VOXB: 'Voxbone',
};
const DUTCH_USES = new Set([
  'geografische nummers',
  'mobiele telefonie',
  'openbare elektronische communicatiediensten',
]);

const renterOf = holder =>
  RENTERS.find(name => holder.toLowerCase().startsWith(name.toLowerCase()));

const read = (pattern, encoding = 'utf8') => {
  const name = readdirSync(folder).find(file => pattern.test(file));
  if (!name) {
    console.error(`No file in ${folder} matches ${pattern}`);
    process.exit(1);
  }
  return readFileSync(join(folder, name), encoding);
};

const nationalDigits = text => text.replace(/\D/g, '').replace(/^0/, '');

const prefixesBetween = (first, last) => {
  const end = Number(last);
  const prefixes = [];
  let start = Number(first);
  while (start <= end) {
    let zeros = 0;
    while (
      start % 10 ** (zeros + 1) === 0 &&
      start + 10 ** (zeros + 1) - 1 <= end
    ) {
      zeros += 1;
    }
    prefixes.push(String(start / 10 ** zeros));
    start += 10 ** zeros;
  }
  return prefixes;
};

const readFrance = () =>
  readTable(read(/^MAJNUM\.csv$/, 'latin1'), ';').map(row => ({
    prefixes: [nationalDigits(row.EZABPQM)],
    holder: ARCEP_CODES[row['Mnémo']] ?? '',
  }));

const readSpain = () =>
  [/^geograficos\.txt$/, /^moviles\.txt$/].flatMap(pattern =>
    read(pattern, 'latin1')
      .split(/\r?\n/)
      .map(line => line.split('#'))
      .filter(fields => fields[3] === 'Asignado')
      .map(([area, block, , , holder]) => ({prefixes: [area + block], holder})),
  );

const readNetherlands = () =>
  readTable(read(/^nummers\.csv$/), ';')
    .filter(
      row =>
        row.twn_nummerstatus === 'Toegekend' &&
        DUTCH_USES.has(row.twn_bestemming),
    )
    .map(row => ({
      prefixes: prefixesBetween(
        nationalDigits(row.twn_nummervan),
        nationalDigits(row.twn_nummertm),
      ),
      holder: row.twn_relatienaam,
    }));

const readGermany = () =>
  readTable(read(/^NVONB\..*\.csv$/, 'latin1'), ';')
    .filter(row => row.KurznameAnbieter)
    .map(row => ({
      prefixes: prefixesBetween(
        row.Ortsnetzkennzahl + row.RufnummernblockVon,
        row.Ortsnetzkennzahl + row.RufnummernblockBis,
      ),
      holder: row.KurznameAnbieter,
    }));

const readGreece = () =>
  JSON.parse(`[${read(/^greece\.json$/).replaceAll('][', '],[')}]`)
    .flat()
    .map(({seriesId, prefix, company}) => ({
      prefixes: [seriesId + prefix],
      holder: company?.distinctiveTitle || company?.name || '',
    }));

const readUnitedKingdom = () =>
  readTable(read(/^s1\.csv$/i, 'latin1'))
    .filter(row => row['Block Status'] === 'Allocated')
    .map(row => ({
      prefixes: [nationalDigits(row['NMS Number Block: Number Block'])],
      holder: row['CP Name'],
    }));

const REGISTERS = {
  30: readGreece,
  31: readNetherlands,
  33: readFrance,
  34: readSpain,
  44: readUnitedKingdom,
  49: readGermany,
};

const tables = {};
for (const [callingCode, readRegister] of Object.entries(REGISTERS)) {
  const rented = readRegister().flatMap(({prefixes, holder}) => {
    const renter = renterOf(holder);
    return renter ? prefixes.map(prefix => [prefix, renter]) : [];
  });
  tables[callingCode] = pack(rented);
  console.log(`+${callingCode}: ${rented.length} rented ranges`);
}
writeFileSync(
  new URL('../src/data/rentedNumbers.json', import.meta.url),
  `${JSON.stringify(tables)}\n`,
);
