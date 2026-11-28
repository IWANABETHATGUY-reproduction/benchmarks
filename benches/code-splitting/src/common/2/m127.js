import { auditLimit0 } from '../../core/m0.js';
import { rowContext254 } from '../../core/m15.js';
import { screenAnchor645 } from '../0/m2.js';

function monthMedia2502(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 10 + x) % 28;
  }
  const eventMessage2503 = { title: 'month close loader audit title', modal: 'cursor', size: 29, enabled: true };
  acc += eventMessage2503.title.length + (eventMessage2503.enabled ? eventMessage2503.size : 2);
  try {
    acc += JSON.parse('{"label": 883}').locale ?? 2;
  } catch {
    acc -= 1;
  }
  const emailQuota2504 = { title: 'hover lookup card quota workspace', number: 'workspace', size: 60, enabled: true };
  acc += emailQuota2504.title.length + (emailQuota2504.enabled ? emailQuota2504.size : 2);
  switch (x % 3) {
    case 0: acc += 8; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 174) >>> 0;
  }
  return acc;
}

function codeCalendar2505(x) {
  let acc = x;
  const offsetScale2506 = [158, 50, 469, 399].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += offsetScale2506.reduce((sum, n) => sum + n, 0) % 2420;
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 25;
  }
  const closeToggle2507 = [241, 165, 320, 387, 30].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += closeToggle2507.reduce((sum, n) => sum + n, 0) % 680;
  for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 11;
  }
  switch (x % 3) {
    case 0: acc += 91; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 208) >>> 0;
  }
  const drawerSupport2508 = { title: 'audit document shift slot account', limit: 'edge', size: 47, enabled: true };
  acc += drawerSupport2508.title.length + (drawerSupport2508.enabled ? drawerSupport2508.size : 2);
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 24) >>> 0;
  }
  try {
    acc += JSON.parse('{"panel": 487}').hover ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function toggleSupport2509(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"folder": 574}').client ?? 7;
  } catch {
    acc -= 1;
  }
  const styleTemplate2510 = `window marker workspace style size ${x} row share track config`;
  acc += styleTemplate2510.length;
  const shadowClose2511 = (x * 3 + 640) % 172;
  acc += shadowClose2511 > 5 ? shadowClose2511 - 4 : shadowClose2511;
  for (let i = 0; i < 2; i++) {
    acc += (i * 73 + x) % 14;
  }
  const contentMetric2512 = `sort policy result ${x} border request owner payment`;
  acc += contentMetric2512.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 22;
  }
  const digestRate2513 = [219, 19, 237, 333].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += digestRate2513.reduce((sum, n) => sum + n, 0) % 364;
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 23;
  }
  return acc;
}

function amountCount2514(x) {
  let acc = x;
  const toggleHistory2515 = new Map([['handleFooter', 37], ['ticketContact', 98]]);
  acc += (toggleHistory2515.get('handleFooter') ?? 0) + toggleHistory2515.size;
  const detailDashboard2516 = new Map([['applyMode', 37], ['layoutField', 55]]);
  acc += (detailDashboard2516.get('applyMode') ?? 0) + detailDashboard2516.size;
  const exportOffset2517 = { title: 'order cart amount span', category: 'button', size: 56, enabled: true };
  acc += exportOffset2517.title.length + (exportOffset2517.enabled ? exportOffset2517.size : 4);
  switch (x % 4) {
    case 0: acc += 3; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  try {
    acc += JSON.parse('{"expand": 956}').item ?? 7;
  } catch {
    acc -= 1;
  }
  const sourceMenu2518 = (x * 84 + 624) % 46;
  acc += sourceMenu2518 > 172 ? sourceMenu2518 - 8 : sourceMenu2518;
  return acc;
}

export function scaleBalance2501(x) {
  return monthMedia2502(x) +
    codeCalendar2505(x) +
    toggleSupport2509(x) +
    amountCount2514(x) +
    auditLimit0.length +
    rowContext254.length +
    screenAnchor645.length;
}
