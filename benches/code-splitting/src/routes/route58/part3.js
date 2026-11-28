import { threadAccount13802 } from './part4.js';
import { trackSection12420 } from '../../features/area4/m3.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { groupContact12372 } from '../../features/area4/m0.js';

function hoverCaption13810(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"balance": 702}').popup ?? 5;
  } catch {
    acc -= 1;
  }
  const marginEdge13811 = (x * 81 + 526) % 21;
  acc += marginEdge13811 > 21 ? marginEdge13811 - 25 : marginEdge13811;
  const accountQuery13812 = new Map([['offsetRole', 94], ['taskLabel', 85]]);
  acc += (accountQuery13812.get('offsetRole') ?? 0) + accountQuery13812.size;
  try {
    acc += JSON.parse('{"drawer": 10}').visible ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"shadow": 442}').tab ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 3548) {
    acc -= 962;
  } else {
    acc += 'link tag style'.length;
  }
  switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 145) >>> 0;
  }
  return acc;
}

function errorParam13813(x) {
  let acc = x;
  const orderTeam13814 = (x * 71 + 750) % 227;
  acc += orderTeam13814 > 165 ? orderTeam13814 - 44 : orderTeam13814;
  const storeScreen13815 = (x * 43 + 103) % 211;
  acc += storeScreen13815 > 197 ? storeScreen13815 - 24 : storeScreen13815;
  const primaryDashboard13816 = { title: 'sample thread style score', domain: 'toggle', size: 51, enabled: true };
  acc += primaryDashboard13816.title.length + (primaryDashboard13816.enabled ? primaryDashboard13816.size : 8);
  const uploadColumn13817 = `folder group shift focus screen ${x} height offset tooltip`;
  acc += uploadColumn13817.length;
  return acc;
}

function styleDigest13818(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 17) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 66) >>> 0;
  }
  const progressFilter13819 = new Map([['contactShadow', 14], ['panelFocus', 78], ['dashboardLimit', 44], ['queryStatus', 76]]);
  acc += (progressFilter13819.get('contactShadow') ?? 0) + progressFilter13819.size;
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  const deltaQuota13820 = (x * 59 + 668) % 398;
  acc += deltaQuota13820 > 36 ? deltaQuota13820 - 36 : deltaQuota13820;
  const limitInput13821 = { title: 'client record queue', user: 'query', size: 34, enabled: true };
  acc += limitInput13821.title.length + (limitInput13821.enabled ? limitInput13821.size : 1);
  const displayLookup13822 = [82, 346, 132, 279, 480, 267, 248, 295].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += displayLookup13822.reduce((sum, n) => sum + n, 0) % 5895;
  const lookupLabel13823 = `cursor lookup limit upload ${x} page screen window task progress`;
  acc += lookupLabel13823.length;
  return acc;
}

function teamToggle13824(x) {
  let acc = x;
  const rateDate13825 = [271, 236, 86, 279, 444, 472, 442, 484].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += rateDate13825.reduce((sum, n) => sum + n, 0) % 4877;
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 19;
  }
  const branchTarget13826 = { title: 'apply badge panel', parent: 'session', size: 27, enabled: true };
  acc += branchTarget13826.title.length + (branchTarget13826.enabled ? branchTarget13826.size : 2);
  return acc;
}

function dashboardRow13827(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 51; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 192) >>> 0;
  }
  return acc;
}

export function eventCache13809(x) {
  return hoverCaption13810(x) +
    errorParam13813(x) +
    styleDigest13818(x) +
    teamToggle13824(x) +
    dashboardRow13827(x) +
    threadAccount13802.length +
    trackSection12420.length +
    buttonConfig12381.length +
    groupContact12372.length;
}
