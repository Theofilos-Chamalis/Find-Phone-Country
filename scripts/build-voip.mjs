import {readFileSync, writeFileSync} from 'node:fs';

import {readTable} from './records.mjs';

const [unitedStates, canada] = process.argv.slice(2);
if (!unitedStates || !canada) {
  console.error(
    'Usage: npm run data:voip -- <ThousandsBlockAssignment_All_Augmented.txt from nanpa.com> <COCodeStatus_ALL.csv from cnac.ca>',
  );
  process.exit(1);
}

const PROVIDERS = [
  '8X8',
  'AIRUS',
  'BANDWIDTH.COM',
  'BRIGHTLINK',
  'CALLWORKS',
  'COMMIO',
  'COMWAVE',
  'CORETEL',
  'EON TELECOM',
  'EXIANT',
  'FIBERNETICS',
  'FIVE9',
  'FRACTEL',
  'HD CARRIER',
  'IDT AMERICA',
  'IP HORIZON',
  'IRISTEL',
  'ISP TELECOM',
  'IXICA',
  'LEAP TELECOM',
  'NEUTRAL TANDEM',
  'NUSO',
  'ONVOY',
  'OPENTACT',
  'PAETEC ITEL',
  'PEERLESS NETWORK',
  'SKYE TELECOM',
  'TELNYX',
  'TERRA NOVA TELECOM',
  'TON80',
  'TWILIO',
  'VOIP INNOVATIONS',
  'VONAGE',
  'WAVENATION',
  'YMAX',
];
const ALL_BLOCKS = 2 ** 10 - 1;

const isProvider = holder => {
  const name = holder.replace(/^\w{4}-/, '').toUpperCase();
  return PROVIDERS.some(provider => name.startsWith(provider));
};

const read = path => readTable(readFileSync(path, 'utf8'));

const holdings = [
  ...read(unitedStates).map(row => ({
    area: row.NPA,
    office: row.NXX,
    blocks: 1 << Number(row.X),
    holder: row['Assigned To'] || row['Code Holder'],
  })),
  ...read(canada).map(row => ({
    area: row.NPA,
    office: row['CO Code (NXX)'],
    blocks: ALL_BLOCKS,
    holder: row.Company,
  })),
];

const areas = {};
for (const {area, office, blocks, holder} of holdings) {
  if (isProvider(holder)) {
    const offices = (areas[area] ??= new Map());
    offices.set(office, (offices.get(office) ?? 0) | blocks);
  }
}

const packOffices = offices =>
  [...offices]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([office, blocks]) => office + blocks.toString(32).padStart(2, '0'))
    .join('');
writeFileSync(
  new URL('../src/data/northAmericanVoip.json', import.meta.url),
  `${JSON.stringify(
    Object.fromEntries(
      Object.entries(areas).map(([area, offices]) => [
        area,
        packOffices(offices),
      ]),
    ),
  )}\n`,
);

console.log(`${Object.keys(areas).length} area codes with VoIP blocks`);
