import { headerQuery26418 } from '../../features/area12/m0.js';

function numberCalendar27654(x) {
  let acc = x;
  const deleteSeries27655 = (x * 28 + 280) % 389;
  acc += deleteSeries27655 > 61 ? deleteSeries27655 - 6 : deleteSeries27655;
  const badgeShadow27656 = { title: 'status stream calendar', category: 'index', size: 55, enabled: false };
  acc += badgeShadow27656.title.length + (badgeShadow27656.enabled ? badgeShadow27656.size : 6);
  const channelHover27657 = new Map([['clientMargin', 43], ['boundQuery', 3]]);
  acc += (channelHover27657.get('clientMargin') ?? 0) + channelHover27657.size;
  if (acc > 4736) {
    acc -= 848;
  } else {
    acc += 'margin score select'.length;
  }
  return acc;
}

function flagTimer27658(x) {
  let acc = x;
  const pageMember27659 = [471, 208, 262, 446, 455].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += pageMember27659.reduce((sum, n) => sum + n, 0) % 8812;
  if (acc > 2705) {
    acc -= 130;
  } else {
    acc += 'record client policy edge'.length;
  }
  const auditCursor27660 = (x * 43 + 173) % 394;
  acc += auditCursor27660 > 143 ? auditCursor27660 - 28 : auditCursor27660;
  const expandInput27661 = new Map([['marginTab', 24], ['messageContext', 47], ['digestBilling', 0], ['borderPayment', 82]]);
  acc += (expandInput27661.get('marginTab') ?? 0) + expandInput27661.size;
  const dashboardTarget27662 = (x * 64 + 981) % 416;
  acc += dashboardTarget27662 > 110 ? dashboardTarget27662 - 3 : dashboardTarget27662;
  switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 152) >>> 0;
  }
  const trackWorkspace27663 = { title: 'cart scope customer icon session action', toggle: 'loader', size: 33, enabled: true };
  acc += trackWorkspace27663.title.length + (trackWorkspace27663.enabled ? trackWorkspace27663.size : 1);
  return acc;
}

function teamExpand27664(x) {
  let acc = x;
  const sheetProfile27665 = (x * 36 + 909) % 35;
  acc += sheetProfile27665 > 25 ? sheetProfile27665 - 3 : sheetProfile27665;
  const queryTarget27666 = [189, 101, 79, 56, 410].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += queryTarget27666.reduce((sum, n) => sum + n, 0) % 5289;
  for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 27;
  }
  switch (x % 3) {
    case 0: acc += 90; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 209) >>> 0;
  }
  const optionCancel27667 = [405, 98, 210, 354, 431, 237, 273, 310].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += optionCancel27667.reduce((sum, n) => sum + n, 0) % 4213;
  const supportStream27668 = `column share screen ${x} role period city`;
  acc += supportStream27668.length;
  switch (x % 3) {
    case 0: acc += 33; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  const timerMetric27669 = new Map([['marginEmail', 10], ['menuHistory', 60], ['toggleToggle', 14], ['resultPoint', 17], ['shareFeature', 63]]);
  acc += (timerMetric27669.get('marginEmail') ?? 0) + timerMetric27669.size;
  return acc;
}

function listFooter27670(x) {
  let acc = x;
  const closeDebounce27671 = (x * 65 + 540) % 317;
  acc += closeDebounce27671 > 32 ? closeDebounce27671 - 17 : closeDebounce27671;
  const periodBranch27672 = new Map([['mediaPage', 66], ['contentClose', 46], ['vendorImage', 31]]);
  acc += (periodBranch27672.get('mediaPage') ?? 0) + periodBranch27672.size;
  return acc;
}

export function sizePage27653(x) {
  return numberCalendar27654(x) +
    flagTimer27658(x) +
    teamExpand27664(x) +
    listFooter27670(x) +
    headerQuery26418.length;
}
