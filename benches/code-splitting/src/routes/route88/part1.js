import { sheetLoader18581 } from './part2.js';
import { handleRow17743 } from '../../features/area7/m14.js';
import { menuDialog17709 } from '../../features/area7/m12.js';
import { deviceAction238 } from '../../core/m14.js';

function spanScope18590(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"category": 152}').caption ?? 8;
  } catch {
    acc -= 1;
  }
  const ruleProject18591 = (x * 3 + 481) % 221;
  acc += ruleProject18591 > 82 ? ruleProject18591 - 17 : ruleProject18591;
  const mediaTab18592 = new Map([['settingHandle', 96], ['seriesVendor', 89]]);
  acc += (mediaTab18592.get('settingHandle') ?? 0) + mediaTab18592.size;
  const handleIcon18593 = (x * 49 + 70) % 335;
  acc += handleIcon18593 > 59 ? handleIcon18593 - 32 : handleIcon18593;
  const sortPrimary18594 = `merge confirm ${x} balance thread`;
  acc += sortPrimary18594.length;
  const requestMargin18595 = `month content locale summary ${x} loader theme`;
  acc += requestMargin18595.length;
  try {
    acc += JSON.parse('{"city": 667}').buffer ?? 6;
  } catch {
    acc -= 1;
  }
  const teamPosition18596 = new Map([['drawerIndex', 77], ['tagExpand', 39], ['ownerPixel', 83]]);
  acc += (teamPosition18596.get('drawerIndex') ?? 0) + teamPosition18596.size;
  return acc;
}

function expandRow18597(x) {
  let acc = x;
  const lookupUpload18598 = new Map([['hoverInvoice', 16], ['trendTimer', 98], ['categoryZone', 4], ['numberQueue', 0]]);
  acc += (lookupUpload18598.get('hoverInvoice') ?? 0) + lookupUpload18598.size;
  const indexVisible18599 = { title: 'user region display header', debounce: 'order', size: 23, enabled: false };
  acc += indexVisible18599.title.length + (indexVisible18599.enabled ? indexVisible18599.size : 6);
  return acc;
}

export function hiddenLink18589(x) {
  return spanScope18590(x) +
    expandRow18597(x) +
    sheetLoader18581.length +
    handleRow17743.length +
    menuDialog17709.length +
    deviceAction238.length;
}
