import { tabPanel30977 } from './part1.js';
import { boundOwner30078 } from '../../features/area14/m15.js';
import { focusTarget29987 } from '../../features/area14/m9.js';
import { anchorZone29912 } from '../../features/area14/m2.js';

function statusAudit30987(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"balance": 985}').payment ?? 8;
  } catch {
    acc -= 1;
  }
  const deltaCode30988 = new Map([['pixelParent', 93], ['vendorTitle', 22], ['editorItem', 41], ['mergeDrawer', 71]]);
  acc += (deltaCode30988.get('pixelParent') ?? 0) + deltaCode30988.size;
  const toggleOption30989 = new Map([['priceColumn', 15], ['confirmPadding', 73]]);
  acc += (toggleOption30989.get('priceColumn') ?? 0) + toggleOption30989.size;
  const itemIcon30990 = [52, 315, 460, 101].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += itemIcon30990.reduce((sum, n) => sum + n, 0) % 9203;
  if (acc > 1599) {
    acc -= 681;
  } else {
    acc += 'active'.length;
  }
  const pickerLimit30991 = new Map([['deltaList', 66], ['blockLoader', 50], ['errorBalance', 46], ['modelBilling', 84]]);
  acc += (pickerLimit30991.get('deltaList') ?? 0) + pickerLimit30991.size;
  if (acc > 360) {
    acc -= 425;
  } else {
    acc += 'model'.length;
  }
  const childFrame30992 = (x * 50 + 344) % 395;
  acc += childFrame30992 > 92 ? childFrame30992 - 39 : childFrame30992;
  return acc;
}

function boundSetting30993(x) {
  let acc = x;
  const buttonFile30994 = (x * 48 + 577) % 122;
  acc += buttonFile30994 > 84 ? buttonFile30994 - 50 : buttonFile30994;
  const scopeChart30995 = (x * 17 + 535) % 460;
  acc += scopeChart30995 > 41 ? scopeChart30995 - 15 : scopeChart30995;
  const cartRange30996 = { title: 'support price share', customer: 'picker', size: 37, enabled: false };
  acc += cartRange30996.title.length + (cartRange30996.enabled ? cartRange30996.size : 9);
  const configCache30997 = `debounce primary export sample ${x} category price title`;
  acc += configCache30997.length;
  if (acc > 3225) {
    acc -= 391;
  } else {
    acc += 'chart index visible'.length;
  }
  if (acc > 1464) {
    acc -= 524;
  } else {
    acc += 'amount edge'.length;
  }
  const displayDigest30998 = { title: 'expand theme progress data modal', queue: 'visible', size: 21, enabled: true };
  acc += displayDigest30998.title.length + (displayDigest30998.enabled ? displayDigest30998.size : 1);
  const themeWorkspace30999 = [267, 474, 451, 204, 255].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += themeWorkspace30999.reduce((sum, n) => sum + n, 0) % 6439;
  return acc;
}

export function statusSelect30986(x) {
  return statusAudit30987(x) +
    boundSetting30993(x) +
    tabPanel30977.length +
    boundOwner30078.length +
    focusTarget29987.length +
    anchorZone29912.length;
}
