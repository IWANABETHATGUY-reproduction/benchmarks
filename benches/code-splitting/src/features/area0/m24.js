import { featureHistory5386 } from './m0.js';
import { spanFooter187 } from '../../core/m12.js';

function debounceView5757(x) {
  let acc = x;
  const deltaRule5758 = `debounce ${x} review`;
  acc += deltaRule5758.length;
  switch (x % 3) {
    case 0: acc += 74; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 19;
  }
  if (acc > 2708) {
    acc -= 68;
  } else {
    acc += 'ticket error'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 23;
  }
  try {
    acc += JSON.parse('{"screen": 18}').calendar ?? 1;
  } catch {
    acc -= 1;
  }
  const primaryLookup5759 = new Map([['planView', 34], ['chartSheet', 19], ['listDigest', 4], ['rateContext', 74], ['profilePreview', 89]]);
  acc += (primaryLookup5759.get('planView') ?? 0) + primaryLookup5759.size;
  const folderTeam5760 = `export calendar zone track ${x} parent point dialog active`;
  acc += folderTeam5760.length;
  return acc;
}

function loaderCursor5761(x) {
  let acc = x;
  const requestRule5762 = [137, 13, 183, 491, 44, 282, 413].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += requestRule5762.reduce((sum, n) => sum + n, 0) % 6236;
  const cachePreview5763 = (x * 48 + 764) % 42;
  acc += cachePreview5763 > 197 ? cachePreview5763 - 30 : cachePreview5763;
  return acc;
}

export function localeCaption5756(x) {
  return debounceView5757(x) +
    loaderCursor5761(x) +
    featureHistory5386.length +
    spanFooter187.length;
}
