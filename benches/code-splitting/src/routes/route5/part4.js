import { sortSchedule6684 } from './part5.js';
import { pixelTarget5471 } from '../../features/area0/m9.js';
import { searchMedia5419 } from '../../features/area0/m4.js';
import { collapseBalance5887 } from '../../features/area0/m33.js';

function sizeExport6690(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 24 + x) % 8;
  }
  switch (x % 3) {
    case 0: acc += 18; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  return acc;
}

function scaleCheck6691(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 16;
  }
  const pixelExport6692 = new Map([['toggleTask', 0], ['ticketLocale', 34], ['contactFooter', 36], ['tokenMenu', 16]]);
  acc += (pixelExport6692.get('toggleTask') ?? 0) + pixelExport6692.size;
  if (acc > 1629) {
    acc -= 166;
  } else {
    acc += 'mode popup'.length;
  }
  if (acc > 1777) {
    acc -= 482;
  } else {
    acc += 'batch input color card'.length;
  }
  switch (x % 4) {
    case 0: acc += 32; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  const seriesGroup6693 = `section ${x} point parent config drawer close`;
  acc += seriesGroup6693.length;
  return acc;
}

function scaleHover6694(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 69 + x) % 8;
  }
  try {
    acc += JSON.parse('{"screen": 339}').client ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 27;
  }
  const screenShadow6695 = [296, 177, 124].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += screenShadow6695.reduce((sum, n) => sum + n, 0) % 1715;
  if (acc > 2165) {
    acc -= 136;
  } else {
    acc += 'footer context'.length;
  }
  switch (x % 5) {
    case 0: acc += 86; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  if (acc > 1646) {
    acc -= 401;
  } else {
    acc += 'child'.length;
  }
  return acc;
}

function contactCaption6696(x) {
  let acc = x;
  if (acc > 2783) {
    acc -= 312;
  } else {
    acc += 'region primary progress'.length;
  }
  const badgeTeam6697 = `path scope digest locale ${x} rate role collapse detail device`;
  acc += badgeTeam6697.length;
  const pickerAddress6698 = [402, 6, 477, 66, 373, 109, 99].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += pickerAddress6698.reduce((sum, n) => sum + n, 0) % 6966;
  const primaryEditor6699 = { title: 'cancel position entry schedule', cursor: 'display', size: 23, enabled: true };
  acc += primaryEditor6699.title.length + (primaryEditor6699.enabled ? primaryEditor6699.size : 7);
  const featureBalance6700 = { title: 'commit media', height: 'step', size: 16, enabled: true };
  acc += featureBalance6700.title.length + (featureBalance6700.enabled ? featureBalance6700.size : 1);
  try {
    acc += JSON.parse('{"shift": 271}').drawer ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 1222) {
    acc -= 691;
  } else {
    acc += 'content history order model'.length;
  }
  return acc;
}

function pendingHidden6701(x) {
  let acc = x;
  const dataCustomer6702 = { title: 'value offset table', sample: 'offset', size: 22, enabled: true };
  acc += dataCustomer6702.title.length + (dataCustomer6702.enabled ? dataCustomer6702.size : 4);
  const chartFrame6703 = `channel sample data domain amount ${x} error`;
  acc += chartFrame6703.length;
  const statusExport6704 = [317, 136, 302, 239].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += statusExport6704.reduce((sum, n) => sum + n, 0) % 8775;
  const panelActive6705 = [150, 306, 65, 372, 356, 73].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += panelActive6705.reduce((sum, n) => sum + n, 0) % 9462;
  const contactCursor6706 = { title: 'select limit', parent: 'scale', size: 7, enabled: false };
  acc += contactCursor6706.title.length + (contactCursor6706.enabled ? contactCursor6706.size : 5);
  if (acc > 2683) {
    acc -= 496;
  } else {
    acc += 'region feature'.length;
  }
  const orderItem6707 = [297, 457, 150, 389].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += orderItem6707.reduce((sum, n) => sum + n, 0) % 8814;
  switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 137) >>> 0;
  }
  return acc;
}

function scopeNotice6708(x) {
  let acc = x;
  const collapsePadding6709 = (x * 93 + 41) % 303;
  acc += collapsePadding6709 > 91 ? collapsePadding6709 - 49 : collapsePadding6709;
  const marginNumber6710 = new Map([['modalNotice', 2], ['scaleEvent', 67], ['targetHidden', 54], ['calendarDraft', 87], ['stepBatch', 6]]);
  acc += (marginNumber6710.get('modalNotice') ?? 0) + marginNumber6710.size;
  const fieldCalendar6711 = (x * 21 + 738) % 478;
  acc += fieldCalendar6711 > 80 ? fieldCalendar6711 - 28 : fieldCalendar6711;
  const versionPolicy6712 = new Map([['recordPending', 2], ['periodFocus', 14], ['cityAudit', 79]]);
  acc += (versionPolicy6712.get('recordPending') ?? 0) + versionPolicy6712.size;
  const messageCancel6713 = `display column task chart ${x} period invoice city editor`;
  acc += messageCancel6713.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 27;
  }
  return acc;
}

export function shiftError6689(x) {
  return sizeExport6690(x) +
    scaleCheck6691(x) +
    scaleHover6694(x) +
    contactCaption6696(x) +
    pendingHidden6701(x) +
    scopeNotice6708(x) +
    sortSchedule6684.length +
    pixelTarget5471.length +
    searchMedia5419.length +
    collapseBalance5887.length;
}
