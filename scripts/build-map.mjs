import {readFileSync, writeFileSync} from 'node:fs';
import {crc32, deflateSync} from 'node:zlib';

const source = process.argv[2];
if (!source) {
  console.error('Usage: npm run data:map -- <folder with Natural Earth files>');
  process.exit(1);
}

const WIDTH = 2000;
const NORTH = 78;
const SOUTH = -56;
const DOTS_AROUND = 360;
const DOT_RADIUS = 0.37;
const ROW_HEIGHT = Math.sqrt(3) / 2;
const MISSING_POINTS = {AC: [-14.4, -7.9], TA: [-12.3, -37.1]};

const project = latitude =>
  1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * latitude * Math.PI) / 180));
const top = project(NORTH);
const tall = top - project(SOUTH);
const height = Math.round((WIDTH * tall) / (2 * Math.PI));
const place = ([longitude, latitude]) => [
  (longitude + 180) / 360,
  Math.min(1, Math.max(0, (top - project(latitude)) / tall)),
];

const readFeatures = name =>
  JSON.parse(readFileSync(`${source}/${name}.geojson`, 'utf8')).features;

const polygons = readFeatures('ne_50m_land')
  .flatMap(({geometry: {type, coordinates}}) =>
    type === 'Polygon' ? [coordinates] : coordinates,
  )
  .map(polygon => {
    const rings = polygon.map(ring =>
      ring.map(point => {
        const [x, y] = place(point);
        return [x * WIDTH, y * height];
      }),
    );
    const xs = rings[0].map(([x]) => x);
    const ys = rings[0].map(([, y]) => y);
    return {
      rings,
      left: Math.min(...xs),
      right: Math.max(...xs),
      top: Math.min(...ys),
      bottom: Math.max(...ys),
    };
  });

const crosses = (x, y, [ax, ay], [bx, by]) =>
  ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax;

const isLand = (x, y) =>
  polygons.some(
    ({rings, left, right, top: upper, bottom}) =>
      x >= left &&
      x <= right &&
      y >= upper &&
      y <= bottom &&
      rings
        .flatMap(ring => ring.map((point, i) => [point, ring.at(i - 1)]))
        .filter(([a, b]) => crosses(x, y, a, b)).length %
        2 ===
        1,
  );

const opacity = new Uint8Array(WIDTH * height);
const gap = WIDTH / DOTS_AROUND;
const radius = gap * DOT_RADIUS;

const drawDot = (cx, cy) => {
  for (let y = Math.floor(cy - radius - 1); y <= cy + radius + 1; y++) {
    for (let x = Math.floor(cx - radius - 1); x <= cx + radius + 1; x++) {
      if (x >= 0 && y >= 0 && x < WIDTH && y < height) {
        const edge = radius + 0.5 - Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
        opacity[y * WIDTH + x] = Math.max(
          opacity[y * WIDTH + x],
          255 * Math.min(1, Math.max(0, edge)),
        );
      }
    }
  }
};

for (let row = 0; row * gap * ROW_HEIGHT < height; row++) {
  const y = gap / 2 + row * gap * ROW_HEIGHT;
  for (let x = row % 2 ? gap : gap / 2; x < WIDTH; x += gap) {
    if (isLand(x, y)) {
      drawDot(x, y);
    }
  }
}

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, checksum]);
};

const header = Buffer.alloc(13);
header.writeUInt32BE(WIDTH, 0);
header.writeUInt32BE(height, 4);
header.set([8, 4], 8);

const pixels = Buffer.alloc((2 * WIDTH + 1) * height);
opacity.forEach((value, i) => {
  const at = 2 * i + Math.floor(i / WIDTH) + 1;
  pixels[at] = 255;
  pixels[at + 1] = value;
});

writeFileSync(
  new URL(
    '../android/app/src/main/res/drawable-nodpi/world_map.png',
    import.meta.url,
  ),
  Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(pixels, {level: 9})),
    chunk('IEND', Buffer.alloc(0)),
  ]),
);

const known = JSON.parse(
  readFileSync(new URL('../src/data/countries.json', import.meta.url), 'utf8'),
);
const labels = {...MISSING_POINTS};
for (const {properties} of [
  ...readFeatures('ne_10m_admin_0_countries'),
  ...readFeatures('ne_50m_admin_0_map_subunits'),
]) {
  for (const id of [properties.ISO_A2_EH, properties.ISO_A2]) {
    labels[id] ??= [properties.LABEL_X, properties.LABEL_Y];
  }
}

const round = value => Number(value.toFixed(4));
const ids = Object.keys(known);
const missing = ids.filter(id => !labels[id]);
if (missing.length > 0) {
  throw new Error(`No map point for ${missing.join(', ')}`);
}
writeFileSync(
  new URL('../src/data/map.json', import.meta.url),
  `${JSON.stringify({
    ratio: round(height / WIDTH),
    points: Object.fromEntries(
      ids.map(id => [id, place(labels[id]).map(round)]),
    ),
  })}\n`,
);

console.log(`${ids.length} map points, ${WIDTH} x ${height} map`);
