import { noticeUpdate24639 } from './m1.js';
import { taskQuota24627 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function contentDocument24848(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 8;
  }
  if (acc > 4857) {
    acc -= 840;
  } else {
    acc += 'padding asset link'.length;
  }
  switch (x % 3) {
    case 0: acc += 45; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 226) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 27; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 139) >>> 0;
  }
  try {
    acc += JSON.parse('{"format": 138}').export ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"marker": 742}').file ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 8;
  }
  const modeOffset24849 = [148, 20, 363, 31, 305, 242, 143, 214].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += modeOffset24849.reduce((sum, n) => sum + n, 0) % 4682;
  switch (x % 4) {
    case 0: acc += 70; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 22) >>> 0;
  }
  return acc;
}

function cityLabel24850(x) {
  let acc = x;
  const customerDebounce24851 = { title: 'apply parent request result', option: 'account', size: 10, enabled: true };
  acc += customerDebounce24851.title.length + (customerDebounce24851.enabled ? customerDebounce24851.size : 9);
  const eventModal24852 = { title: 'drawer score', route: 'asset', size: 23, enabled: true };
  acc += eventModal24852.title.length + (eventModal24852.enabled ? eventModal24852.size : 4);
  const paramTooltip24853 = [343, 94, 482, 495, 260, 97].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += paramTooltip24853.reduce((sum, n) => sum + n, 0) % 6670;
  const noticePlan24854 = new Map([['errorButton', 69], ['codeLabel', 91]]);
  acc += (noticePlan24854.get('errorButton') ?? 0) + noticePlan24854.size;
  const eventAnchor24855 = { title: 'source range primary notice section range', session: 'tooltip', size: 8, enabled: false };
  acc += eventAnchor24855.title.length + (eventAnchor24855.enabled ? eventAnchor24855.size : 7);
  return acc;
}

function collapseAmount24856(x) {
  let acc = x;
  const headerLimit24857 = (x * 40 + 894) % 314;
  acc += headerLimit24857 > 170 ? headerLimit24857 - 27 : headerLimit24857;
  const rateBalance24858 = { title: 'audit thread shadow check action', buffer: 'display', size: 33, enabled: false };
  acc += rateBalance24858.title.length + (rateBalance24858.enabled ? rateBalance24858.size : 5);
  const colorLoader24859 = { title: 'title preview', audit: 'update', size: 19, enabled: true };
  acc += colorLoader24859.title.length + (colorLoader24859.enabled ? colorLoader24859.size : 4);
  const pointTrack24860 = new Map([['invoiceHover', 80], ['assetFlag', 88]]);
  acc += (pointTrack24860.get('invoiceHover') ?? 0) + pointTrack24860.size;
  switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 19) >>> 0;
  }
  return acc;
}

export function scopeStyle24847(x) {
  return contentDocument24848(x) +
    cityLabel24850(x) +
    collapseAmount24856(x) +
    noticeUpdate24639.length +
    taskQuota24627.length +
    auditLimit0.length;
}
