import { expandFeature24 } from '../../core/m2.js';

function panelTitle26765(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"close": 503}').color ?? 8;
  } catch {
    acc -= 1;
  }
  const categoryEmail26766 = (x * 79 + 31) % 73;
  acc += categoryEmail26766 > 170 ? categoryEmail26766 - 13 : categoryEmail26766;
  for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 7;
  }
  const uploadDashboard26767 = new Map([['batchToken', 22], ['sourcePeriod', 4]]);
  acc += (uploadDashboard26767.get('batchToken') ?? 0) + uploadDashboard26767.size;
  const menuHeader26768 = { title: 'search locale loader cursor button', review: 'option', size: 3, enabled: true };
  acc += menuHeader26768.title.length + (menuHeader26768.enabled ? menuHeader26768.size : 7);
  const headerTemplate26769 = (x * 56 + 545) % 242;
  acc += headerTemplate26769 > 92 ? headerTemplate26769 - 12 : headerTemplate26769;
  const ruleQueue26770 = `balance ${x} feature`;
  acc += ruleQueue26770.length;
  const sortContact26771 = (x * 30 + 957) % 376;
  acc += sortContact26771 > 69 ? sortContact26771 - 47 : sortContact26771;
  return acc;
}

function cursorPrimary26772(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  const shadowLimit26773 = (x * 69 + 44) % 13;
  acc += shadowLimit26773 > 126 ? shadowLimit26773 - 31 : shadowLimit26773;
  try {
    acc += JSON.parse('{"preview": 695}').page ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 3381) {
    acc -= 405;
  } else {
    acc += 'team caption handle'.length;
  }
  if (acc > 4367) {
    acc -= 536;
  } else {
    acc += 'visible batch file'.length;
  }
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  return acc;
}

function edgeTemplate26774(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 28;
  }
  const monthShift26775 = new Map([['actionBranch', 66], ['calendarScale', 11], ['reviewScreen', 92], ['shiftChannel', 81], ['handleTheme', 72]]);
  acc += (monthShift26775.get('actionBranch') ?? 0) + monthShift26775.size;
  const exportColor26776 = [294, 74, 298, 419, 165, 253, 39].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += exportColor26776.reduce((sum, n) => sum + n, 0) % 2673;
  return acc;
}

export function editorHeight26764(x) {
  return panelTitle26765(x) +
    cursorPrimary26772(x) +
    edgeTemplate26774(x) +
    expandFeature24.length;
}
