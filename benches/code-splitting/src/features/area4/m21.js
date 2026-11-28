import { groupContact12372 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function optionFooter12682(x) {
  let acc = x;
  const sectionCheck12683 = { title: 'view frame task', item: 'cart', size: 55, enabled: false };
  acc += sectionCheck12683.title.length + (sectionCheck12683.enabled ? sectionCheck12683.size : 9);
  switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 254) >>> 0;
  }
  const fieldSearch12684 = (x * 66 + 737) % 156;
  acc += fieldSearch12684 > 50 ? fieldSearch12684 - 4 : fieldSearch12684;
  const hoverFolder12685 = { title: 'workspace editor', domain: 'handle', size: 15, enabled: true };
  acc += hoverFolder12685.title.length + (hoverFolder12685.enabled ? hoverFolder12685.size : 7);
  return acc;
}

function contentCard12686(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"cache": 485}').sort ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 325) {
    acc -= 911;
  } else {
    acc += 'expand profile link'.length;
  }
  const deleteBuffer12687 = new Map([['boundIcon', 24], ['zoneAsset', 38], ['lookupQuery', 51], ['activeDraft', 53]]);
  acc += (deleteBuffer12687.get('boundIcon') ?? 0) + deleteBuffer12687.size;
  const mergeAddress12688 = (x * 43 + 344) % 63;
  acc += mergeAddress12688 > 40 ? mergeAddress12688 - 49 : mergeAddress12688;
  if (acc > 2402) {
    acc -= 270;
  } else {
    acc += 'result border'.length;
  }
  const drawerVendor12689 = (x * 33 + 861) % 214;
  acc += drawerVendor12689 > 168 ? drawerVendor12689 - 29 : drawerVendor12689;
  return acc;
}

function layoutSelect12690(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"message": 595}').content ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 32; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 80; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  const entryModel12691 = { title: 'panel count flag', card: 'email', size: 44, enabled: true };
  acc += entryModel12691.title.length + (entryModel12691.enabled ? entryModel12691.size : 8);
  return acc;
}

export function timerTrend12681(x) {
  return optionFooter12682(x) +
    contentCard12686(x) +
    layoutSelect12690(x) +
    groupContact12372.length +
    auditLimit0.length;
}
