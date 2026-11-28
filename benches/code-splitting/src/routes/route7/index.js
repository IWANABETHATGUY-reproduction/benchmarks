import { shiftParam7008 } from './part0.js';
import { numberInput601 } from '../../core/m39.js';
import { tagFlag130 } from '../../core/m8.js';

function regionAccount7012(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"mode": 373}').param ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 541) {
    acc -= 700;
  } else {
    acc += 'client'.length;
  }
  const commitSize7013 = `color merge city support shadow ${x} detail menu progress image border`;
  acc += commitSize7013.length;
  const parentModel7014 = { title: 'banner bound route icon event', section: 'owner', size: 14, enabled: false };
  acc += parentModel7014.title.length + (parentModel7014.enabled ? parentModel7014.size : 2);
  return acc;
}

function featureDomain7015(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"group": 251}').handle ?? 5;
  } catch {
    acc -= 1;
  }
  const teamTheme7016 = [298, 284, 323, 154, 461, 139, 50, 231].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += teamTheme7016.reduce((sum, n) => sum + n, 0) % 1427;
  switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  const paramDrawer7017 = `email ${x} title option marker`;
  acc += paramDrawer7017.length;
  const hoverAddress7018 = [13, 62, 433, 240].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += hoverAddress7018.reduce((sum, n) => sum + n, 0) % 340;
  if (acc > 3481) {
    acc -= 463;
  } else {
    acc += 'email'.length;
  }
  const collapseHandle7019 = (x * 15 + 298) % 115;
  acc += collapseHandle7019 > 137 ? collapseHandle7019 - 38 : collapseHandle7019;
  return acc;
}

export function viewRule7011(x) {
  return regionAccount7012(x) +
    featureDomain7015(x) +
    shiftParam7008.length +
    numberInput601.length +
    tagFlag130.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return viewRule7011(x) + widget.default(x);
}
