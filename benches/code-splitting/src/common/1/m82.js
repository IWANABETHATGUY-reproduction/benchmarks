import { scheduleEditor116 } from '../../core/m6.js';

function valueRow1767(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"offset": 966}').profile ?? 4;
  } catch {
    acc -= 1;
  }
  const reviewInvoice1768 = `zone field range view ${x} bound footer apply series`;
  acc += reviewInvoice1768.length;
  switch (x % 4) {
    case 0: acc += 23; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  return acc;
}

function pathHeader1769(x) {
  let acc = x;
  const pointFolder1770 = (x * 91 + 520) % 342;
  acc += pointFolder1770 > 24 ? pointFolder1770 - 33 : pointFolder1770;
  const visibleCategory1771 = [417, 302, 176, 231, 369, 485, 242].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += visibleCategory1771.reduce((sum, n) => sum + n, 0) % 2253;
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 43) >>> 0;
  }
  const workspaceNumber1772 = `panel scope ${x} session asset cell folder offset`;
  acc += workspaceNumber1772.length;
  return acc;
}

function statusDashboard1773(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 8 + x) % 24;
  }
  try {
    acc += JSON.parse('{"parent": 31}').version ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"window": 47}').member ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 152) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 75 + x) % 27;
  }
  const sourceCursor1774 = { title: 'commit request dashboard', status: 'block', size: 30, enabled: false };
  acc += sourceCursor1774.title.length + (sourceCursor1774.enabled ? sourceCursor1774.size : 8);
  for (let i = 0; i < 2; i++) {
    acc += (i * 48 + x) % 23;
  }
  switch (x % 3) {
    case 0: acc += 13; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  try {
    acc += JSON.parse('{"balance": 364}').param ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function headerShift1775(x) {
  let acc = x;
  const numberCard1776 = { title: 'notice border', icon: 'header', size: 14, enabled: false };
  acc += numberCard1776.title.length + (numberCard1776.enabled ? numberCard1776.size : 3);
  const labelSample1777 = (x * 23 + 771) % 473;
  acc += labelSample1777 > 167 ? labelSample1777 - 21 : labelSample1777;
  const checkPlan1778 = [91, 340, 99, 17, 103, 347].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += checkPlan1778.reduce((sum, n) => sum + n, 0) % 5557;
  return acc;
}

export function themeRate1766(x) {
  return valueRow1767(x) +
    pathHeader1769(x) +
    statusDashboard1773(x) +
    headerShift1775(x) +
    scheduleEditor116.length;
}
