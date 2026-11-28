import { auditLimit0 } from '../../core/m0.js';

function totalTimer22930(x) {
  let acc = x;
  const orderCity22931 = new Map([['actionCaption', 46], ['imageBlock', 92]]);
  acc += (orderCity22931.get('actionCaption') ?? 0) + orderCity22931.size;
  const borderContent22932 = `column schedule pending ${x} context balance step region badge`;
  acc += borderContent22932.length;
  const totalFile22933 = { title: 'update toggle ticket entry', button: 'cell', size: 42, enabled: false };
  acc += totalFile22933.title.length + (totalFile22933.enabled ? totalFile22933.size : 7);
  const labelFocus22934 = (x * 65 + 784) % 282;
  acc += labelFocus22934 > 70 ? labelFocus22934 - 3 : labelFocus22934;
  const captionEvent22935 = new Map([['menuHandle', 8], ['resultScreen', 35]]);
  acc += (captionEvent22935.get('menuHandle') ?? 0) + captionEvent22935.size;
  switch (x % 3) {
    case 0: acc += 69; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 42) >>> 0;
  }
  return acc;
}

function contactExpand22936(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 8;
  }
  try {
    acc += JSON.parse('{"channel": 990}').header ?? 4;
  } catch {
    acc -= 1;
  }
  const pixelPicker22937 = { title: 'buffer frame border', folder: 'bound', size: 54, enabled: false };
  acc += pixelPicker22937.title.length + (pixelPicker22937.enabled ? pixelPicker22937.size : 5);
  return acc;
}

class RegionBatch22938 {
  constructor(x) {
    this.x = x;
  }
  applySession() {
    const x = this.x;
    let acc = x;
    const deltaDebounce22939 = (x * 75 + 670) % 220;
  acc += deltaDebounce22939 > 113 ? deltaDebounce22939 - 10 : deltaDebounce22939;
    try {
    acc += JSON.parse('{"audit": 355}').summary ?? 8;
  } catch {
    acc -= 1;
  }
    const blockLocale22940 = [120, 368, 445, 271, 49, 155, 425, 366].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += blockLocale22940.reduce((sum, n) => sum + n, 0) % 3818;
    acc += this.quotaSearch();
    return acc;
  }
  quotaSearch() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 253) >>> 0;
  }
    const numberCalendar22941 = [448, 475, 476, 157, 241, 212, 346, 62].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += numberCalendar22941.reduce((sum, n) => sum + n, 0) % 3730;
    const rateUser22942 = (x * 45 + 419) % 371;
  acc += rateUser22942 > 60 ? rateUser22942 - 30 : rateUser22942;
    return acc;
  }
}

function screenDebounce22943(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"tag": 664}').position ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 1527) {
    acc -= 374;
  } else {
    acc += 'dashboard sort'.length;
  }
  return acc;
}

export function featureChannel22929(x) {
  return totalTimer22930(x) +
    contactExpand22936(x) +
    new RegionBatch22938(x).applySession() +
    screenDebounce22943(x) +
    auditLimit0.length;
}
