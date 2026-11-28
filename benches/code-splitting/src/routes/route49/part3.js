import { anchorPosition13132 } from './part4.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { teamFrame689 } from '../../common/0/m8.js';

function panelPage13153(x) {
  let acc = x;
  const shadowFolder13154 = new Map([['resultItem', 30], ['headerApply', 86], ['versionOrder', 95]]);
  acc += (shadowFolder13154.get('resultItem') ?? 0) + shadowFolder13154.size;
  const draftBorder13155 = (x * 19 + 672) % 400;
  acc += draftBorder13155 > 41 ? draftBorder13155 - 14 : draftBorder13155;
  const sectionFrame13156 = [143, 277, 67, 97].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += sectionFrame13156.reduce((sum, n) => sum + n, 0) % 9469;
  const paddingPopup13157 = (x * 75 + 653) % 148;
  acc += paddingPopup13157 > 156 ? paddingPopup13157 - 9 : paddingPopup13157;
  const menuView13158 = `edge invoice block store ${x} zone profile`;
  acc += menuView13158.length;
  return acc;
}

function taskDelete13159(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 67) >>> 0;
  }
  const selectRow13160 = new Map([['totalCustomer', 51], ['handleTimer', 31], ['ticketExpand', 90], ['workspaceDigest', 10], ['trendNotice', 1]]);
  acc += (selectRow13160.get('totalCustomer') ?? 0) + selectRow13160.size;
  switch (x % 5) {
    case 0: acc += 14; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 222) >>> 0;
  }
  if (acc > 4183) {
    acc -= 235;
  } else {
    acc += 'span calendar step frame'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 22;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 16;
  }
  try {
    acc += JSON.parse('{"folder": 11}').calendar ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 49; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  const collapseExport13161 = { title: 'media batch mode cart drawer share', payment: 'history', size: 59, enabled: true };
  acc += collapseExport13161.title.length + (collapseExport13161.enabled ? collapseExport13161.size : 1);
  return acc;
}

function entryHeader13162(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"review": 751}').role ?? 4;
  } catch {
    acc -= 1;
  }
  const scoreLayout13163 = new Map([['handleNumber', 51], ['visibleColor', 68]]);
  acc += (scoreLayout13163.get('handleNumber') ?? 0) + scoreLayout13163.size;
  return acc;
}

export function invoiceChannel13152(x) {
  return panelPage13153(x) +
    taskDelete13159(x) +
    entryHeader13162(x) +
    anchorPosition13132.length +
    buttonConfig12381.length +
    groupContact12372.length +
    teamFrame689.length;
}
