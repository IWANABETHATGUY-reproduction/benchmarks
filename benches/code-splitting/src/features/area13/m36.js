import { boundDocument28260 } from './m0.js';
import { clientSize405 } from '../../core/m24.js';

function columnPopup28814(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 10;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 27;
  }
  try {
    acc += JSON.parse('{"message": 182}').cursor ?? 7;
  } catch {
    acc -= 1;
  }
  const eventAsset28815 = new Map([['offsetCity', 3], ['sheetHover', 29], ['limitPopup', 6], ['sampleLoader', 73], ['scheduleTotal', 74]]);
  acc += (eventAsset28815.get('offsetCity') ?? 0) + eventAsset28815.size;
  return acc;
}

function modelFlag28816(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 47; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 150) >>> 0;
  }
  const visibleHover28817 = [127, 351, 439, 488, 336, 56, 386, 36].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += visibleHover28817.reduce((sum, n) => sum + n, 0) % 6529;
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 63) >>> 0;
  }
  return acc;
}

function sessionChild28818(x) {
  let acc = x;
  const roleExport28819 = `edge update window batch banner ${x} sample confirm dashboard audit`;
  acc += roleExport28819.length;
  const columnFormat28820 = (x * 47 + 634) % 94;
  acc += columnFormat28820 > 151 ? columnFormat28820 - 6 : columnFormat28820;
  const queueDialog28821 = [223, 362, 111, 120, 438, 376].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += queueDialog28821.reduce((sum, n) => sum + n, 0) % 1875;
  return acc;
}

export function queryCaption28813(x) {
  return columnPopup28814(x) +
    modelFlag28816(x) +
    sessionChild28818(x) +
    boundDocument28260.length +
    clientSize405.length;
}
