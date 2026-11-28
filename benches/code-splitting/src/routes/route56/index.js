import { filterTheme13773 } from './part0.js';
import { countComment139 } from '../../core/m9.js';
import { auditLimit0 } from '../../core/m0.js';

function roleCategory13781(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"summary": 191}').field ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 26;
  }
  const primaryTag13782 = (x * 68 + 381) % 224;
  acc += primaryTag13782 > 140 ? primaryTag13782 - 40 : primaryTag13782;
  const activeShadow13783 = { title: 'sample digest history menu', email: 'column', size: 20, enabled: true };
  acc += activeShadow13783.title.length + (activeShadow13783.enabled ? activeShadow13783.size : 7);
  const tagChart13784 = `order customer share ${x} customer balance`;
  acc += tagChart13784.length;
  switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  return acc;
}

class MonthBanner13785 {
  constructor(x) {
    this.x = x;
  }
  heightAnchor() {
    const x = this.x;
    let acc = x;
    const positionWindow13786 = new Map([['handleLoader', 17], ['cartRule', 53], ['mediaCursor', 79]]);
  acc += (positionWindow13786.get('handleLoader') ?? 0) + positionWindow13786.size;
    switch (x % 3) {
    case 0: acc += 76; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 228) >>> 0;
  }
    return acc;
  }
}

export function projectSupport13780(x) {
  return roleCategory13781(x) +
    new MonthBanner13785(x).heightAnchor() +
    filterTheme13773.length +
    countComment139.length +
    auditLimit0.length;
}

export default function render(x) {
  return projectSupport13780(x);
}
