import { customerFormat26487 } from '../../features/area12/m5.js';

class DataField27993 {
  constructor(x) {
    this.x = x;
  }
  modeScore() {
    const x = this.x;
    let acc = x;
    if (acc > 1626) {
    acc -= 857;
  } else {
    acc += 'date workspace hidden'.length;
  }
    const bufferLoader27994 = new Map([['tokenSort', 85], ['paramNumber', 40], ['queueVersion', 92], ['applyContact', 95], ['ticketIndex', 5]]);
  acc += (bufferLoader27994.get('tokenSort') ?? 0) + bufferLoader27994.size;
    for (let i = 0; i < 2; i++) {
    acc += (i * 64 + x) % 7;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 13;
  }
    const borderRange27995 = new Map([['tagAction', 85], ['auditView', 25], ['clusterPrice', 48]]);
  acc += (borderRange27995.get('tagAction') ?? 0) + borderRange27995.size;
    const totalAsset27996 = [228, 20, 123, 17, 91, 73, 228].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += totalAsset27996.reduce((sum, n) => sum + n, 0) % 2000;
    const rangeToken27997 = `calendar bound ${x} handle debounce width`;
  acc += rangeToken27997.length;
    const metricCategory27998 = { title: 'buffer rate request loader window', caption: 'theme', size: 46, enabled: false };
  acc += metricCategory27998.title.length + (metricCategory27998.enabled ? metricCategory27998.size : 9);
    return acc;
  }
}

function layoutDevice27999(x) {
  let acc = x;
  const slotUpload28000 = (x * 36 + 942) % 261;
  acc += slotUpload28000 > 62 ? slotUpload28000 - 32 : slotUpload28000;
  switch (x % 3) {
    case 0: acc += 13; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  const listSearch28001 = (x * 60 + 775) % 235;
  acc += listSearch28001 > 58 ? listSearch28001 - 12 : listSearch28001;
  const roleDocument28002 = new Map([['summaryMonth', 12], ['reportResult', 34], ['widthBatch', 53]]);
  acc += (roleDocument28002.get('summaryMonth') ?? 0) + roleDocument28002.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 18;
  }
  return acc;
}

function sampleList28003(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 24; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 7) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 97; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 58) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 30; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 13) >>> 0;
  }
  const loaderAsset28004 = [308, 188, 143, 16].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += loaderAsset28004.reduce((sum, n) => sum + n, 0) % 4921;
  switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 8;
  }
  const collapseScale28005 = [433, 198, 392, 238, 393, 141].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += collapseScale28005.reduce((sum, n) => sum + n, 0) % 7059;
  return acc;
}

function dataFile28006(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 211) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  return acc;
}

export function pointNotice27992(x) {
  return new DataField27993(x).modeScore() +
    layoutDevice27999(x) +
    sampleList28003(x) +
    dataFile28006(x) +
    customerFormat26487.length;
}
