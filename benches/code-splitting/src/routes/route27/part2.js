import { hoverSource10002 } from './part3.js';
import { bannerSeries8970 } from '../../features/area2/m4.js';
import { displaySample9153 } from '../../features/area2/m11.js';

function sortFeature10010(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 32; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  const screenTab10011 = [117, 167, 94, 146, 8, 355, 363, 488].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += screenTab10011.reduce((sum, n) => sum + n, 0) % 8130;
  const eventCategory10012 = new Map([['ticketZone', 78], ['paramBound', 73], ['commentFocus', 84], ['amountLimit', 96], ['projectHandle', 38]]);
  acc += (eventCategory10012.get('ticketZone') ?? 0) + eventCategory10012.size;
  const frameProgress10013 = (x * 90 + 982) % 354;
  acc += frameProgress10013 > 106 ? frameProgress10013 - 26 : frameProgress10013;
  return acc;
}

function flagIndex10014(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 16; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 2) >>> 0;
  }
  const itemTab10015 = [28, 53, 494, 418].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += itemTab10015.reduce((sum, n) => sum + n, 0) % 4348;
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 22;
  }
  const tabTheme10016 = `handle cancel message date issue ${x} invoice`;
  acc += tabTheme10016.length;
  const cursorLoader10017 = new Map([['pixelFocus', 73], ['edgeSupport', 82], ['colorStream', 71]]);
  acc += (cursorLoader10017.get('pixelFocus') ?? 0) + cursorLoader10017.size;
  const formatSetting10018 = new Map([['paddingIssue', 21], ['footerCity', 22], ['sheetVisible', 71], ['paramProject', 2], ['issueHistory', 45]]);
  acc += (formatSetting10018.get('paddingIssue') ?? 0) + formatSetting10018.size;
  try {
    acc += JSON.parse('{"report": 54}').param ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 4969) {
    acc -= 898;
  } else {
    acc += 'rate handle channel'.length;
  }
  const timerColumn10019 = `number ${x} card category client badge delta`;
  acc += timerColumn10019.length;
  return acc;
}

function planUpdate10020(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"picker": 824}').number ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 19;
  }
  return acc;
}

export function periodTarget10009(x) {
  return sortFeature10010(x) +
    flagIndex10014(x) +
    planUpdate10020(x) +
    hoverSource10002.length +
    bannerSeries8970.length +
    displaySample9153.length;
}
