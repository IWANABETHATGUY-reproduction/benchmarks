import { auditLimit0 } from '../../core/m0.js';
import { hoverClient658 } from '../../common/0/m4.js';

function fileColumn29998(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 20;
  }
  const zoneChild29999 = [239, 63, 428, 10, 35, 369].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += zoneChild29999.reduce((sum, n) => sum + n, 0) % 1802;
  const groupDelta30000 = (x * 12 + 734) % 391;
  acc += groupDelta30000 > 98 ? groupDelta30000 - 2 : groupDelta30000;
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 9;
  }
  const settingHeight30001 = [308, 269, 110, 169, 455, 107].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += settingHeight30001.reduce((sum, n) => sum + n, 0) % 4960;
  const captionPayment30002 = { title: 'summary dialog invoice contact format', metric: 'detail', size: 55, enabled: true };
  acc += captionPayment30002.title.length + (captionPayment30002.enabled ? captionPayment30002.size : 9);
  switch (x % 5) {
    case 0: acc += 66; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 125) >>> 0;
  }
  return acc;
}

function parentPicker30003(x) {
  let acc = x;
  const headerDelta30004 = new Map([['calendarCount', 5], ['summaryFooter', 74], ['tableEdge', 67], ['cancelPlan', 26]]);
  acc += (headerDelta30004.get('calendarCount') ?? 0) + headerDelta30004.size;
  try {
    acc += JSON.parse('{"margin": 338}').height ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  try {
    acc += JSON.parse('{"pending": 489}').span ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function linkToggle30005(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 28;
  }
  return acc;
}

export function popupPoint29997(x) {
  return fileColumn29998(x) +
    parentPicker30003(x) +
    linkToggle30005(x) +
    auditLimit0.length +
    hoverClient658.length;
}
