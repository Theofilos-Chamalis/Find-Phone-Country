import {existsSync, readFileSync, writeFileSync} from 'node:fs';

const source = process.argv[2];
if (!source || !existsSync(source)) {
  console.error(
    'Usage: npm run data:us -- <path to ThousandsBlockAssignment_All_Augmented.txt from nanpa.com>',
  );
  process.exit(1);
}

const PROVIDERS = [
  '8X8',
  'BANDWIDTH.COM',
  'BRIGHTLINK',
  'CALLWORKS',
  'COMMIO',
  'EXIANT',
  'FRACTEL',
  'HD CARRIER',
  'IP HORIZON',
  'LEAP TELECOM',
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

const readFields = line =>
  [...line.matchAll(/("[^"]*"|[^,]*)(?:,|$)/g)].map(([, field]) =>
    field.replaceAll('"', '').trim(),
  );

const isProvider = holder => {
  const name = holder.replace(/^\w{4}-/, '');
  return PROVIDERS.some(provider => name.startsWith(provider));
};

const [header, ...lines] = readFileSync(source, 'utf8').split(/\r?\n/);
const column = Object.fromEntries(
  readFields(header).map((name, index) => [name, index]),
);

const areas = {};
for (const line of lines) {
  const fields = readFields(line);
  const holder = fields[column['Assigned To']] || fields[column['Code Holder']];
  if (holder && isProvider(holder)) {
    const offices = (areas[fields[column.NPA]] ??= new Map());
    const office = fields[column.NXX];
    const block = 1 << Number(fields[column.X]);
    offices.set(office, (offices.get(office) ?? 0) | block);
  }
}

const pack = offices =>
  [...offices]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([office, mask]) => office + mask.toString(32).padStart(2, '0'))
    .join('');
writeFileSync(
  new URL('../src/data/usVoip.json', import.meta.url),
  `${JSON.stringify(
    Object.fromEntries(
      Object.entries(areas).map(([area, offices]) => [area, pack(offices)]),
    ),
  )}\n`,
);

console.log(`${Object.keys(areas).length} US area codes with VoIP blocks`);
