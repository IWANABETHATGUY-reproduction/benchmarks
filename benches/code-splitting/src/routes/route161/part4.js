import { boundDocument28260 } from '../../features/area13/m0.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { rangePolicy28427 } from '../../features/area13/m9.js';
import { cartCategory631 } from '../../common/0/m0.js';

function domainImage29242(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 66; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 188) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 9 + x) % 8;
  }
  try {
    acc += JSON.parse('{"support": 761}').trend ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 26;
  }
  const scaleHeader29243 = [40, 462, 202, 61].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += scaleHeader29243.reduce((sum, n) => sum + n, 0) % 5737;
  const errorFeature29244 = new Map([['limitPath', 6], ['boundEvent', 51], ['statusResult', 69]]);
  acc += (errorFeature29244.get('limitPath') ?? 0) + errorFeature29244.size;
  const formatChild29245 = (x * 74 + 90) % 201;
  acc += formatChild29245 > 114 ? formatChild29245 - 49 : formatChild29245;
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  if (acc > 3539) {
    acc -= 457;
  } else {
    acc += 'modal notice schedule contact'.length;
  }
  return acc;
}

function contentSelect29246(x) {
  let acc = x;
  if (acc > 4226) {
    acc -= 190;
  } else {
    acc += 'support member shadow event'.length;
  }
  const confirmBadge29247 = `progress profile ${x} cluster member section feature billing`;
  acc += confirmBadge29247.length;
  switch (x % 5) {
    case 0: acc += 8; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 21) >>> 0;
  }
  const itemCity29248 = { title: 'zone digest apply content', upload: 'query', size: 14, enabled: true };
  acc += itemCity29248.title.length + (itemCity29248.enabled ? itemCity29248.size : 8);
  return acc;
}

export function headerOwner29241(x) {
  return domainImage29242(x) +
    contentSelect29246(x) +
    boundDocument28260.length +
    badgeContact28307.length +
    rangePolicy28427.length +
    cartCategory631.length;
}
