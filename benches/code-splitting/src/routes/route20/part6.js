import { pendingColor7593 } from '../../features/area1/m16.js';
import { localeSlot7720 } from '../../features/area1/m25.js';
import { visibleStatus1036 } from '../../common/0/m30.js';
import { spanFooter187 } from '../../core/m12.js';

function columnFooter8581(x) {
  let acc = x;
  if (acc > 662) {
    acc -= 590;
  } else {
    acc += 'trend month action'.length;
  }
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 255) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 11;
  }
  const requestLabel8582 = { title: 'message slot', display: 'ticket', size: 46, enabled: true };
  acc += requestLabel8582.title.length + (requestLabel8582.enabled ? requestLabel8582.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 31 + x) % 8;
  }
  if (acc > 881) {
    acc -= 77;
  } else {
    acc += 'store queue'.length;
  }
  return acc;
}

function entryChild8583(x) {
  let acc = x;
  const headerOrder8584 = [258, 392, 119, 484].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += headerOrder8584.reduce((sum, n) => sum + n, 0) % 1138;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 12;
  }
  if (acc > 2437) {
    acc -= 114;
  } else {
    acc += 'apply step style address'.length;
  }
  if (acc > 3999) {
    acc -= 852;
  } else {
    acc += 'section quota edge cell'.length;
  }
  return acc;
}

function metricCommit8585(x) {
  let acc = x;
  const colorSize8586 = new Map([['offsetData', 66], ['screenField', 60], ['layoutPage', 96], ['pointConfig', 65]]);
  acc += (colorSize8586.get('offsetData') ?? 0) + colorSize8586.size;
  try {
    acc += JSON.parse('{"screen": 796}').profile ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"debounce": 275}').debounce ?? 7;
  } catch {
    acc -= 1;
  }
  const widthCity8587 = new Map([['buttonTab', 12], ['trackParam', 40], ['cityLimit', 59]]);
  acc += (widthCity8587.get('buttonTab') ?? 0) + widthCity8587.size;
  return acc;
}

export function parentTrack8580(x) {
  return columnFooter8581(x) +
    entryChild8583(x) +
    metricCommit8585(x) +
    pendingColor7593.length +
    localeSlot7720.length +
    visibleStatus1036.length +
    spanFooter187.length;
}
