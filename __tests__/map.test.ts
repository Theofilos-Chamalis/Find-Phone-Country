import countries from '../src/data/countries.json';
import map from '../src/data/map.json';

test('every country has a place on the map', () => {
  expect(Object.keys(map.points).sort()).toEqual(Object.keys(countries).sort());
  for (const point of Object.values(map.points)) {
    expect(Math.min(...point)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...point)).toBeLessThanOrEqual(1);
  }
});
