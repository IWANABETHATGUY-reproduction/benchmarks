import { editorDebounce27880 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { scheduleEditor116 } from '../../core/m6.js';

function limitComment27890(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 21;
  }
  try {
    acc += JSON.parse('{"scale": 406}').role ?? 1;
  } catch {
    acc -= 1;
  }
  const commitLink27891 = (x * 51 + 474) % 208;
  acc += commitLink27891 > 45 ? commitLink27891 - 14 : commitLink27891;
  const datePrimary27892 = [145, 454, 155, 381, 413, 406, 257].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += datePrimary27892.reduce((sum, n) => sum + n, 0) % 483;
  if (acc > 1188) {
    acc -= 712;
  } else {
    acc += 'view limit modal'.length;
  }
  const groupResult27893 = `shadow ${x} digest tooltip layout`;
  acc += groupResult27893.length;
  switch (x % 4) {
    case 0: acc += 87; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  return acc;
}

class EmailTemplate27894 {
  constructor(x) {
    this.x = x;
  }
  pixelButton() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 7;
  }
    const commentTemplate27895 = { title: 'target section menu', track: 'column', size: 60, enabled: false };
  acc += commentTemplate27895.title.length + (commentTemplate27895.enabled ? commentTemplate27895.size : 1);
    acc += this.scaleCalendar();
    return acc;
  }
  scaleCalendar() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"price": 727}').list ?? 8;
  } catch {
    acc -= 1;
  }
    if (acc > 1880) {
    acc -= 696;
  } else {
    acc += 'point bound'.length;
  }
    return acc;
  }
}

export function chartCode27889(x) {
  return limitComment27890(x) +
    new EmailTemplate27894(x).pixelButton() +
    editorDebounce27880.length +
    auditLimit0.length +
    scheduleEditor116.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return chartCode27889(x) + widget.default(x);
}
