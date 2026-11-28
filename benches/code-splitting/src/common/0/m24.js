import { scheduleEditor116 } from '../../core/m6.js';
import { auditLimit0 } from '../../core/m0.js';

function contentProfile947(x) {
  let acc = x;
  const panelMode948 = { title: 'city order', image: 'dashboard', size: 46, enabled: true };
  acc += panelMode948.title.length + (panelMode948.enabled ? panelMode948.size : 7);
  if (acc > 2384) {
    acc -= 196;
  } else {
    acc += 'width document active padding'.length;
  }
  try {
    acc += JSON.parse('{"progress": 167}').child ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 7; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  return acc;
}

function anchorFolder949(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 50; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  if (acc > 368) {
    acc -= 73;
  } else {
    acc += 'edge cluster margin'.length;
  }
  const buttonSlot950 = [170, 45, 108, 155].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += buttonSlot950.reduce((sum, n) => sum + n, 0) % 5587;
  return acc;
}

function issueShift951(x) {
  let acc = x;
  const sourceBalance952 = (x * 20 + 313) % 138;
  acc += sourceBalance952 > 92 ? sourceBalance952 - 40 : sourceBalance952;
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 223) >>> 0;
  }
  const themeTotal953 = `rate display ${x} number`;
  acc += themeTotal953.length;
  try {
    acc += JSON.parse('{"score": 891}').comment ?? 4;
  } catch {
    acc -= 1;
  }
  const domainConfirm954 = new Map([['pointPlan', 58], ['marginRule', 60]]);
  acc += (domainConfirm954.get('pointPlan') ?? 0) + domainConfirm954.size;
  return acc;
}

function tooltipVersion955(x) {
  let acc = x;
  const totalCaption956 = new Map([['indexSource', 18], ['tabBalance', 76], ['contextUser', 24], ['collapseAmount', 0], ['seriesPlan', 53]]);
  acc += (totalCaption956.get('indexSource') ?? 0) + totalCaption956.size;
  try {
    acc += JSON.parse('{"city": 277}').export ?? 2;
  } catch {
    acc -= 1;
  }
  const themeRequest957 = `error trend width loader history ${x} param`;
  acc += themeRequest957.length;
  return acc;
}

export function limitResult946(x) {
  return contentProfile947(x) +
    anchorFolder949(x) +
    issueShift951(x) +
    tooltipVersion955(x) +
    scheduleEditor116.length +
    auditLimit0.length;
}
