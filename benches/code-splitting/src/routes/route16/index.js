import { scopeDrawer8334 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';
import { optionEdge69 } from '../../core/m4.js';

function cancelEditor8355(x) {
  let acc = x;
  const versionEntry8356 = new Map([['cancelPeriod', 70], ['deletePlan', 70], ['cityBalance', 25], ['stepAction', 13], ['zoneBadge', 40]]);
  acc += (versionEntry8356.get('cancelPeriod') ?? 0) + versionEntry8356.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 14;
  }
  try {
    acc += JSON.parse('{"comment": 178}').field ?? 7;
  } catch {
    acc -= 1;
  }
  const userQueue8357 = new Map([['cellCache', 74], ['projectQuery', 76], ['pixelPage', 11], ['scaleDraft', 64]]);
  acc += (userQueue8357.get('cellCache') ?? 0) + userQueue8357.size;
  const recordImage8358 = new Map([['debounceDelta', 19], ['sortSlot', 52], ['imageGroup', 36], ['cursorPicker', 54]]);
  acc += (recordImage8358.get('debounceDelta') ?? 0) + recordImage8358.size;
  const pickerVendor8359 = new Map([['contentCode', 72], ['paddingScore', 12]]);
  acc += (pickerVendor8359.get('contentCode') ?? 0) + pickerVendor8359.size;
  const tokenEmail8360 = [451, 388, 88, 313, 316, 60, 345].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += tokenEmail8360.reduce((sum, n) => sum + n, 0) % 2288;
  return acc;
}

function userBanner8361(x) {
  let acc = x;
  const primaryDate8362 = `loader lookup total visible file ${x} delete lookup`;
  acc += primaryDate8362.length;
  const handleTab8363 = (x * 29 + 157) % 490;
  acc += handleTab8363 > 55 ? handleTab8363 - 9 : handleTab8363;
  switch (x % 3) {
    case 0: acc += 99; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 29) >>> 0;
  }
  const widthClient8364 = { title: 'balance label loader', chart: 'field', size: 54, enabled: false };
  acc += widthClient8364.title.length + (widthClient8364.enabled ? widthClient8364.size : 9);
  const chartBadge8365 = (x * 13 + 186) % 255;
  acc += chartBadge8365 > 63 ? chartBadge8365 - 22 : chartBadge8365;
  return acc;
}

export function categoryRoute8354(x) {
  return cancelEditor8355(x) +
    userBanner8361(x) +
    scopeDrawer8334.length +
    expandFeature24.length +
    optionEdge69.length;
}

export default function render(x) {
  return categoryRoute8354(x);
}
