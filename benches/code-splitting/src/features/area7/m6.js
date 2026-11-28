import { styleClose17514 } from './m2.js';
import { templateRow17466 } from './m0.js';
import { themePayment195 } from '../../core/m13.js';

function periodShift17592(x) {
  let acc = x;
  const queryRoute17593 = new Map([['mediaVisible', 84], ['displayFolder', 25], ['debounceEdge', 55]]);
  acc += (queryRoute17593.get('mediaVisible') ?? 0) + queryRoute17593.size;
  try {
    acc += JSON.parse('{"input": 700}').display ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"hidden": 164}').anchor ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"history": 504}').message ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 4478) {
    acc -= 537;
  } else {
    acc += 'anchor batch zone'.length;
  }
  return acc;
}

function seriesTrend17594(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 26;
  }
  const shadowCursor17595 = new Map([['noticeProfile', 34], ['offsetTemplate', 33], ['customerQuery', 75], ['pickerChild', 75]]);
  acc += (shadowCursor17595.get('noticeProfile') ?? 0) + shadowCursor17595.size;
  switch (x % 3) {
    case 0: acc += 70; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 122) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 31;
  }
  const buttonFormat17596 = (x * 95 + 728) % 461;
  acc += buttonFormat17596 > 106 ? buttonFormat17596 - 45 : buttonFormat17596;
  const recordPopup17597 = { title: 'offset column index pending offset window', order: 'input', size: 2, enabled: false };
  acc += recordPopup17597.title.length + (recordPopup17597.enabled ? recordPopup17597.size : 5);
  const focusBalance17598 = (x * 88 + 430) % 206;
  acc += focusBalance17598 > 182 ? focusBalance17598 - 6 : focusBalance17598;
  return acc;
}

function eventOrder17599(x) {
  let acc = x;
  const confirmEmail17600 = { title: 'billing shadow tab row', parent: 'dashboard', size: 45, enabled: true };
  acc += confirmEmail17600.title.length + (confirmEmail17600.enabled ? confirmEmail17600.size : 1);
  const projectFooter17601 = [147, 340, 195, 115, 292].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += projectFooter17601.reduce((sum, n) => sum + n, 0) % 6449;
  const tableInput17602 = `team region height ${x} filter card`;
  acc += tableInput17602.length;
  try {
    acc += JSON.parse('{"point": 325}').lookup ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 2857) {
    acc -= 500;
  } else {
    acc += 'error'.length;
  }
  return acc;
}

function accountMessage17603(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 16;
  }
  const boundSeries17604 = `title content banner ${x} total team sort`;
  acc += boundSeries17604.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 28;
  }
  return acc;
}

function orderRate17605(x) {
  let acc = x;
  const emailToggle17606 = (x * 62 + 477) % 108;
  acc += emailToggle17606 > 30 ? emailToggle17606 - 21 : emailToggle17606;
  const taskFeature17607 = { title: 'check marker', policy: 'scale', size: 64, enabled: false };
  acc += taskFeature17607.title.length + (taskFeature17607.enabled ? taskFeature17607.size : 4);
  const folderProject17608 = [185, 90, 88, 297].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += folderProject17608.reduce((sum, n) => sum + n, 0) % 3068;
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 44) >>> 0;
  }
  const deviceCode17609 = { title: 'height rate month', cell: 'width', size: 54, enabled: false };
  acc += deviceCode17609.title.length + (deviceCode17609.enabled ? deviceCode17609.size : 4);
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 15;
  }
  const clusterView17610 = new Map([['timerBlock', 73], ['listOffset', 25], ['contentCount', 59]]);
  acc += (clusterView17610.get('timerBlock') ?? 0) + clusterView17610.size;
  const sectionRoute17611 = (x * 78 + 187) % 30;
  acc += sectionRoute17611 > 160 ? sectionRoute17611 - 33 : sectionRoute17611;
  return acc;
}

function contextSample17612(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"hover": 705}').apply ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function footerUpdate17591(x) {
  return periodShift17592(x) +
    seriesTrend17594(x) +
    eventOrder17599(x) +
    accountMessage17603(x) +
    orderRate17605(x) +
    contextSample17612(x) +
    styleClose17514.length +
    templateRow17466.length +
    themePayment195.length;
}
