import { pickerColor21299 } from './m3.js';
import { auditLimit0 } from '../../core/m0.js';

function cartRow21671(x) {
  let acc = x;
  const optionFile21672 = `draft section link primary ${x} search commit support table`;
  acc += optionFile21672.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 16;
  }
  const valueSession21673 = { title: 'vendor schedule input border', owner: 'frame', size: 21, enabled: false };
  acc += valueSession21673.title.length + (valueSession21673.enabled ? valueSession21673.size : 5);
  const slotDocument21674 = (x * 61 + 718) % 257;
  acc += slotDocument21674 > 187 ? slotDocument21674 - 25 : slotDocument21674;
  return acc;
}

function scheduleSummary21675(x) {
  let acc = x;
  const scopeHandle21676 = (x * 90 + 202) % 490;
  acc += scopeHandle21676 > 10 ? scopeHandle21676 - 17 : scopeHandle21676;
  if (acc > 3486) {
    acc -= 384;
  } else {
    acc += 'period role offset layout'.length;
  }
  switch (x % 4) {
    case 0: acc += 3; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 8; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 114) >>> 0;
  }
  const documentCart21677 = [211, 136, 339, 79, 236, 411, 98, 463].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += documentCart21677.reduce((sum, n) => sum + n, 0) % 811;
  const inputPlan21678 = `panel source field ${x} pixel`;
  acc += inputPlan21678.length;
  try {
    acc += JSON.parse('{"frame": 978}').delta ?? 2;
  } catch {
    acc -= 1;
  }
  const tokenSelect21679 = `display ticket debounce profile focus ${x} report locale`;
  acc += tokenSelect21679.length;
  return acc;
}

function progressPath21680(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 15) >>> 0;
  }
  return acc;
}

export function cartBanner21670(x) {
  return cartRow21671(x) +
    scheduleSummary21675(x) +
    progressPath21680(x) +
    pickerColor21299.length +
    auditLimit0.length;
}
