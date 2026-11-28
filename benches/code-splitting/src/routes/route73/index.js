import { loaderTeam16391 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { sizeCell8 } from '../../core/m1.js';

class ScheduleActive16414 {
  constructor(x) {
    this.x = x;
  }
  ownerCard() {
    const x = this.x;
    let acc = x;
    const debounceRoute16415 = `template ${x} hover email`;
  acc += debounceRoute16415.length;
    const valueDashboard16416 = new Map([['clientResult', 78], ['confirmChart', 76], ['branchCount', 24], ['sizeRequest', 84]]);
  acc += (valueDashboard16416.get('clientResult') ?? 0) + valueDashboard16416.size;
    acc += this.modalFooter();
    acc += this.mediaUpdate();
    return acc;
  }
  modalFooter() {
    const x = this.x;
    let acc = x;
    const confirmPanel16417 = { title: 'height tab category icon vendor', file: 'path', size: 45, enabled: false };
  acc += confirmPanel16417.title.length + (confirmPanel16417.enabled ? confirmPanel16417.size : 9);
    const commitStyle16418 = [50, 300, 399, 101, 94].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += commitStyle16418.reduce((sum, n) => sum + n, 0) % 2897;
    return acc;
  }
  mediaUpdate() {
    const x = this.x;
    let acc = x;
    if (acc > 4045) {
    acc -= 598;
  } else {
    acc += 'loader folder'.length;
  }
    const streamClose16419 = [26, 70, 342, 101, 306].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += streamClose16419.reduce((sum, n) => sum + n, 0) % 6876;
    return acc;
  }
}

function threadMonth16420(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 27;
  }
  try {
    acc += JSON.parse('{"margin": 696}').group ?? 6;
  } catch {
    acc -= 1;
  }
  const recordApply16421 = new Map([['featureTemplate', 55], ['priceHandle', 38], ['primaryMenu', 87]]);
  acc += (recordApply16421.get('featureTemplate') ?? 0) + recordApply16421.size;
  return acc;
}

export function applySource16413(x) {
  return new ScheduleActive16414(x).ownerCard() +
    threadMonth16420(x) +
    loaderTeam16391.length +
    auditLimit0.length +
    sizeCell8.length;
}

export default function render(x) {
  return applySource16413(x);
}
