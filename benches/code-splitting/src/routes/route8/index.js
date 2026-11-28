import { displayMenu7129 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

function parentLoader7144(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 54; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 180) >>> 0;
  }
  const queryVersion7145 = new Map([['priceSetting', 95], ['labelIndex', 31], ['reviewComment', 57]]);
  acc += (queryVersion7145.get('priceSetting') ?? 0) + queryVersion7145.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 19;
  }
  try {
    acc += JSON.parse('{"account": 256}').locale ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 61; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 70) >>> 0;
  }
  return acc;
}

function folderDisplay7146(x) {
  let acc = x;
  const labelExport7147 = { title: 'email input', marker: 'account', size: 39, enabled: false };
  acc += labelExport7147.title.length + (labelExport7147.enabled ? labelExport7147.size : 3);
  const windowCount7148 = (x * 5 + 41) % 348;
  acc += windowCount7148 > 191 ? windowCount7148 - 8 : windowCount7148;
  const versionReview7149 = [425, 283, 121, 76, 178].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += versionReview7149.reduce((sum, n) => sum + n, 0) % 1752;
  return acc;
}

export function menuSlot7143(x) {
  return parentLoader7144(x) +
    folderDisplay7146(x) +
    displayMenu7129.length +
    sizeCell8.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return menuSlot7143(x) + widget.default(x);
}
