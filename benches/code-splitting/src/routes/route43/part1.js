import { contactReport11874 } from './part2.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { labelTask11100 } from '../../features/area3/m30.js';

function sourceScreen11895(x) {
  let acc = x;
  const valueDialog11896 = `hover review channel ${x} cart width view`;
  acc += valueDialog11896.length;
  const tagActive11897 = (x * 21 + 124) % 400;
  acc += tagActive11897 > 157 ? tagActive11897 - 20 : tagActive11897;
  const stepWindow11898 = new Map([['channelPayment', 91], ['tabConfig', 97], ['addressAmount', 78], ['updateVisible', 65]]);
  acc += (stepWindow11898.get('channelPayment') ?? 0) + stepWindow11898.size;
  return acc;
}

function dataOrder11899(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"screen": 129}').padding ?? 4;
  } catch {
    acc -= 1;
  }
  const scopeTag11900 = [366, 95, 398, 420, 319].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += scopeTag11900.reduce((sum, n) => sum + n, 0) % 3717;
  if (acc > 3874) {
    acc -= 165;
  } else {
    acc += 'range slot team cancel'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 9;
  }
  const threadStyle11901 = `team focus ${x} path track`;
  acc += threadStyle11901.length;
  const inputPath11902 = new Map([['pageGroup', 75], ['storeImage', 1], ['summaryComment', 31]]);
  acc += (inputPath11902.get('pageGroup') ?? 0) + inputPath11902.size;
  if (acc > 1464) {
    acc -= 418;
  } else {
    acc += 'link range'.length;
  }
  try {
    acc += JSON.parse('{"modal": 573}').frame ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function childToken11903(x) {
  let acc = x;
  if (acc > 2706) {
    acc -= 65;
  } else {
    acc += 'step tooltip height'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 17;
  }
  switch (x % 5) {
    case 0: acc += 25; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 26) >>> 0;
  }
  try {
    acc += JSON.parse('{"icon": 977}').schedule ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 665) {
    acc -= 831;
  } else {
    acc += 'label draft'.length;
  }
  const dateOffset11904 = [363, 116, 152, 324, 78, 115, 480].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += dateOffset11904.reduce((sum, n) => sum + n, 0) % 9568;
  const requestOwner11905 = [350, 124, 414].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += requestOwner11905.reduce((sum, n) => sum + n, 0) % 6972;
  const sizeNotice11906 = `total ${x} route sheet cart`;
  acc += sizeNotice11906.length;
  return acc;
}

function contactUser11907(x) {
  let acc = x;
  const menuQueue11908 = { title: 'handle path', toggle: 'margin', size: 7, enabled: false };
  acc += menuQueue11908.title.length + (menuQueue11908.enabled ? menuQueue11908.size : 4);
  const rateFormat11909 = `sample ${x} card report active`;
  acc += rateFormat11909.length;
  const mergeMedia11910 = new Map([['closeExpand', 49], ['historyProject', 61], ['deleteDate', 75]]);
  acc += (mergeMedia11910.get('closeExpand') ?? 0) + mergeMedia11910.size;
  return acc;
}

export function regionResult11894(x) {
  return sourceScreen11895(x) +
    dataOrder11899(x) +
    childToken11903(x) +
    contactUser11907(x) +
    contactReport11874.length +
    confirmBatch10578.length +
    labelTask11100.length;
}
