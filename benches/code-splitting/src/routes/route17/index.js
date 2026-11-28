import { fieldZone8371 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';

function formatMedia8391(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 22;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 9;
  }
  const applyHeight8392 = (x * 16 + 693) % 484;
  acc += applyHeight8392 > 57 ? applyHeight8392 - 35 : applyHeight8392;
  if (acc > 1910) {
    acc -= 813;
  } else {
    acc += 'popup request record param'.length;
  }
  const recordShift8393 = new Map([['auditPrimary', 18], ['applyWindow', 81], ['editorCaption', 65], ['menuQuota', 2]]);
  acc += (recordShift8393.get('auditPrimary') ?? 0) + recordShift8393.size;
  const itemLoader8394 = new Map([['deltaRange', 87], ['pathNumber', 92], ['slotUpdate', 29]]);
  acc += (itemLoader8394.get('deltaRange') ?? 0) + itemLoader8394.size;
  return acc;
}

export function selectActive8390(x) {
  return formatMedia8391(x) +
    fieldZone8371.length +
    cursorToken87.length;
}

export default function render(x) {
  return selectActive8390(x);
}
