import { paddingLabel7601 } from './m17.js';
import { expandFeature24 } from '../../core/m2.js';

class MarkerStore7930 {
  constructor(x) {
    this.x = x;
  }
  chartIssue() {
    const x = this.x;
    let acc = x;
    const contextProject7931 = (x * 73 + 411) % 242;
  acc += contextProject7931 > 141 ? contextProject7931 - 47 : contextProject7931;
    try {
    acc += JSON.parse('{"button": 61}').height ?? 6;
  } catch {
    acc -= 1;
  }
    const offsetRule7932 = [33, 87, 188, 254, 257].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += offsetRule7932.reduce((sum, n) => sum + n, 0) % 4781;
    return acc;
  }
}

function deviceTheme7933(x) {
  let acc = x;
  if (acc > 4609) {
    acc -= 231;
  } else {
    acc += 'metric'.length;
  }
  const scaleDetail7934 = [218, 19, 16].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += scaleDetail7934.reduce((sum, n) => sum + n, 0) % 5955;
  const optionSeries7935 = new Map([['roleDevice', 86], ['progressOption', 29], ['configExpand', 65]]);
  acc += (optionSeries7935.get('roleDevice') ?? 0) + optionSeries7935.size;
  try {
    acc += JSON.parse('{"chart": 530}').shift ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function bufferBorder7936(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 138) >>> 0;
  }
  const sizeSize7937 = { title: 'card timer task', flag: 'project', size: 63, enabled: false };
  acc += sizeSize7937.title.length + (sizeSize7937.enabled ? sizeSize7937.size : 2);
  return acc;
}

export function limitSearch7929(x) {
  return new MarkerStore7930(x).chartIssue() +
    deviceTheme7933(x) +
    bufferBorder7936(x) +
    paddingLabel7601.length +
    expandFeature24.length;
}
