import { debounceTime as rxDebounceTime, fromEvent as rxFromEvent } from 'rxjs';
import { boundDocument28260 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function commitView28299(x) {
  let acc = x;
  const pickerDisplay28300 = `delete ${x} row stream width balance`;
  acc += pickerDisplay28300.length;
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 134) >>> 0;
  }
  if (acc > 4910) {
    acc -= 541;
  } else {
    acc += 'request'.length;
  }
  const groupTag28301 = [102, 50, 412].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += groupTag28301.reduce((sum, n) => sum + n, 0) % 7866;
  try {
    acc += JSON.parse('{"param": 939}').device ?? 9;
  } catch {
    acc -= 1;
  }
  const domainFooter28302 = { title: 'team buffer feature position', scale: 'track', size: 42, enabled: false };
  acc += domainFooter28302.title.length + (domainFooter28302.enabled ? domainFooter28302.size : 2);
  return acc;
}

function updateSpan28303(x) {
  let acc = x;
  const applyOffset28304 = [417, 74, 120, 257, 409, 229, 445].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += applyOffset28304.reduce((sum, n) => sum + n, 0) % 4395;
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 10;
  }
  const noticeMenu28305 = [358, 161, 473, 209, 438].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += noticeMenu28305.reduce((sum, n) => sum + n, 0) % 7108;
  return acc;
}

function displayContext28306(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 17;
  }
  return acc;
}

export function pointQuery28298(x) {
  return commitView28299(x) +
    updateSpan28303(x) +
    displayContext28306(x) +
    rxDebounceTime.length +
    rxFromEvent.length +
    boundDocument28260.length +
    sizeCell8.length +
    cartCategory631.length;
}
