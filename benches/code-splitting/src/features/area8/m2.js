import { BehaviorSubject as rxBehaviorSubject, fromEvent as rxFromEvent } from 'rxjs';
import { emailClient19155 } from './m1.js';
import { optionStatus19139 } from './m0.js';
import { expandFeature24 } from '../../core/m2.js';

function calendarEdge19181(x) {
  let acc = x;
  const boundRow19182 = new Map([['indexModal', 66], ['windowDelta', 68]]);
  acc += (boundRow19182.get('indexModal') ?? 0) + boundRow19182.size;
  try {
    acc += JSON.parse('{"request": 933}').margin ?? 1;
  } catch {
    acc -= 1;
  }
  const cartSummary19183 = { title: 'audit invoice parent', padding: 'editor', size: 37, enabled: true };
  acc += cartSummary19183.title.length + (cartSummary19183.enabled ? cartSummary19183.size : 9);
  return acc;
}

function focusEdge19184(x) {
  let acc = x;
  const tagDetail19185 = { title: 'position pending export field cache config', caption: 'loader', size: 42, enabled: false };
  acc += tagDetail19185.title.length + (tagDetail19185.enabled ? tagDetail19185.size : 7);
  const closeSetting19186 = { title: 'invoice footer thread', share: 'target', size: 63, enabled: true };
  acc += closeSetting19186.title.length + (closeSetting19186.enabled ? closeSetting19186.size : 7);
  if (acc > 679) {
    acc -= 163;
  } else {
    acc += 'primary thread commit'.length;
  }
  try {
    acc += JSON.parse('{"config": 781}').zone ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function displayThread19180(x) {
  return calendarEdge19181(x) +
    focusEdge19184(x) +
    rxBehaviorSubject.length +
    rxFromEvent.length +
    emailClient19155.length +
    optionStatus19139.length +
    expandFeature24.length;
}
