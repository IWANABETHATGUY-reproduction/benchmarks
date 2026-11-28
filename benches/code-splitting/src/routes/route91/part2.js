import { domainFlag18709 } from './part3.js';
import { themeAmount17527 } from '../../features/area7/m3.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { spanImage17584 } from '../../features/area7/m5.js';
import { settingPrimary728 } from '../../common/0/m10.js';

function pageThread18732(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 234) >>> 0;
  }
  const timerTheme18733 = (x * 69 + 687) % 406;
  acc += timerTheme18733 > 110 ? timerTheme18733 - 37 : timerTheme18733;
  const featureSelect18734 = { title: 'group owner card', merge: 'param', size: 46, enabled: true };
  acc += featureSelect18734.title.length + (featureSelect18734.enabled ? featureSelect18734.size : 1);
  return acc;
}

function profileAddress18735(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"export": 251}').popup ?? 8;
  } catch {
    acc -= 1;
  }
  const tagExpand18736 = `input index delta ${x} policy detail color delta height`;
  acc += tagExpand18736.length;
  switch (x % 4) {
    case 0: acc += 51; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 191) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 13;
  }
  const offsetCursor18737 = { title: 'image file data preview commit mode', shadow: 'anchor', size: 42, enabled: true };
  acc += offsetCursor18737.title.length + (offsetCursor18737.enabled ? offsetCursor18737.size : 6);
  return acc;
}

function detailUpdate18738(x) {
  let acc = x;
  const scheduleTitle18739 = `merge ${x} frame template`;
  acc += scheduleTitle18739.length;
  switch (x % 4) {
    case 0: acc += 69; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 112) >>> 0;
  }
  const heightZone18740 = (x * 68 + 235) % 190;
  acc += heightZone18740 > 52 ? heightZone18740 - 20 : heightZone18740;
  try {
    acc += JSON.parse('{"pending": 281}').theme ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function userValue18731(x) {
  return pageThread18732(x) +
    profileAddress18735(x) +
    detailUpdate18738(x) +
    domainFlag18709.length +
    themeAmount17527.length +
    templateRow17466.length +
    spanImage17584.length +
    settingPrimary728.length;
}
