import { searchHandle13943 } from './part3.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { applyThread12925 } from '../../features/area4/m36.js';

function borderCategory13977(x) {
  let acc = x;
  const timerTable13978 = `user ${x} flag merge model update schedule`;
  acc += timerTable13978.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 26;
  }
  if (acc > 2609) {
    acc -= 667;
  } else {
    acc += 'template parent badge locale'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 13;
  }
  try {
    acc += JSON.parse('{"caption": 446}').child ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function captionFeature13979(x) {
  let acc = x;
  const supportScale13980 = new Map([['modelHeight', 13], ['closeContent', 97], ['sourceLocale', 51]]);
  acc += (supportScale13980.get('modelHeight') ?? 0) + supportScale13980.size;
  switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  const stepTask13981 = { title: 'request merge batch range card', billing: 'target', size: 42, enabled: false };
  acc += stepTask13981.title.length + (stepTask13981.enabled ? stepTask13981.size : 5);
  const indexCustomer13982 = `flag ${x} option update plan param child`;
  acc += indexCustomer13982.length;
  const settingPosition13983 = [76, 315, 397, 95, 465, 83, 0].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += settingPosition13983.reduce((sum, n) => sum + n, 0) % 293;
  switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 251) >>> 0;
  }
  if (acc > 4234) {
    acc -= 902;
  } else {
    acc += 'shift color'.length;
  }
  return acc;
}

export function roleList13976(x) {
  return borderCategory13977(x) +
    captionFeature13979(x) +
    searchHandle13943.length +
    buttonConfig12381.length +
    applyThread12925.length;
}
