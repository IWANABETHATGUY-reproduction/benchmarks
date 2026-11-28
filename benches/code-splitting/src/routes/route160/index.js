import { modePath29225 } from './part0.js';
import { historyRange448 } from '../../core/m29.js';
import { storeDraft395 } from '../../core/m23.js';

function tooltipOrder29235(x) {
  let acc = x;
  const fieldBalance29236 = (x * 77 + 135) % 274;
  acc += fieldBalance29236 > 53 ? fieldBalance29236 - 38 : fieldBalance29236;
  const profileColumn29237 = `record display cell point ${x} address width rate dashboard folder`;
  acc += profileColumn29237.length;
  const updateExport29238 = (x * 3 + 634) % 398;
  acc += updateExport29238 > 179 ? updateExport29238 - 38 : updateExport29238;
  const scaleTicket29239 = `report ${x} domain list address`;
  acc += scaleTicket29239.length;
  if (acc > 3601) {
    acc -= 646;
  } else {
    acc += 'upload'.length;
  }
  const inputRole29240 = [382, 261, 296, 416, 140].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += inputRole29240.reduce((sum, n) => sum + n, 0) % 7406;
  return acc;
}

export function folderDate29234(x) {
  return tooltipOrder29235(x) +
    modePath29225.length +
    historyRange448.length +
    storeDraft395.length;
}

export default function render(x) {
  return folderDate29234(x);
}
