import { dateMerge9151 } from '../../features/area2/m10.js';
import { contactAmount9213 } from '../../features/area2/m12.js';

function sectionGroup10564(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"count": 600}').order ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 95; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 105) >>> 0;
  }
  const seriesThread10565 = `sample task span ${x} row footer export branch visible`;
  acc += seriesThread10565.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 15;
  }
  return acc;
}

function childConfirm10566(x) {
  let acc = x;
  if (acc > 2185) {
    acc -= 185;
  } else {
    acc += 'pixel display'.length;
  }
  const orderCategory10567 = [352, 113, 340, 108, 500, 156, 179].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += orderCategory10567.reduce((sum, n) => sum + n, 0) % 3425;
  const supportClose10568 = new Map([['sourceMessage', 25], ['deviceAudit', 13], ['trackResult', 72], ['editorSlot', 79], ['userUser', 46]]);
  acc += (supportClose10568.get('sourceMessage') ?? 0) + supportClose10568.size;
  if (acc > 1156) {
    acc -= 54;
  } else {
    acc += 'target cart'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 25;
  }
  return acc;
}

function resultStyle10569(x) {
  let acc = x;
  const detailBranch10570 = (x * 86 + 933) % 66;
  acc += detailBranch10570 > 101 ? detailBranch10570 - 20 : detailBranch10570;
  const regionChild10571 = { title: 'plan order', media: 'feature', size: 26, enabled: false };
  acc += regionChild10571.title.length + (regionChild10571.enabled ? regionChild10571.size : 9);
  try {
    acc += JSON.parse('{"confirm": 133}').policy ?? 8;
  } catch {
    acc -= 1;
  }
  const displayModal10572 = new Map([['heightStatus', 75], ['footerFlag', 28], ['codeSelect', 84], ['rangeBorder', 36], ['layoutCluster', 38]]);
  acc += (displayModal10572.get('heightStatus') ?? 0) + displayModal10572.size;
  return acc;
}

function deltaSupport10573(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 71 + x) % 13;
  }
  const reviewDate10574 = `column ${x} active target order margin`;
  acc += reviewDate10574.length;
  try {
    acc += JSON.parse('{"region": 358}').support ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function indexMedia10563(x) {
  return sectionGroup10564(x) +
    childConfirm10566(x) +
    resultStyle10569(x) +
    deltaSupport10573(x) +
    dateMerge9151.length +
    contactAmount9213.length;
}
