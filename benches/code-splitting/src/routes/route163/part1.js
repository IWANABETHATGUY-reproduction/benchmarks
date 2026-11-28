import { assetMenu29465 } from './part2.js';
import { projectSearch28433 } from '../../features/area13/m11.js';
import { badgeContact28307 } from '../../features/area13/m2.js';

class FilterComment29475 {
  constructor(x) {
    this.x = x;
  }
  colorFile() {
    const x = this.x;
    let acc = x;
    const editorTeam29476 = { title: 'primary input model card color status', edge: 'target', size: 41, enabled: false };
  acc += editorTeam29476.title.length + (editorTeam29476.enabled ? editorTeam29476.size : 3);
    try {
    acc += JSON.parse('{"focus": 223}').popup ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.metricSummary();
    acc += this.spanStore();
    return acc;
  }
  metricSummary() {
    const x = this.x;
    let acc = x;
    const styleSeries29477 = [384, 377, 278, 233, 324].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += styleSeries29477.reduce((sum, n) => sum + n, 0) % 9507;
    const sessionDashboard29478 = [411, 120, 53, 55, 228, 335].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += sessionDashboard29478.reduce((sum, n) => sum + n, 0) % 9024;
    return acc;
  }
  spanStore() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 193) >>> 0;
  }
    const scopeMerge29479 = `option mode ${x} close order`;
  acc += scopeMerge29479.length;
    return acc;
  }
}

function badgeReport29480(x) {
  let acc = x;
  const threadAction29481 = [434, 322, 270, 35, 374, 128].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += threadAction29481.reduce((sum, n) => sum + n, 0) % 2649;
  const commitSlot29482 = (x * 86 + 396) % 240;
  acc += commitSlot29482 > 13 ? commitSlot29482 - 8 : commitSlot29482;
  switch (x % 4) {
    case 0: acc += 70; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 83) >>> 0;
  }
  const shiftProgress29483 = (x * 74 + 987) % 268;
  acc += shiftProgress29483 > 160 ? shiftProgress29483 - 13 : shiftProgress29483;
  const accountInvoice29484 = { title: 'cancel issue image format link period', query: 'toggle', size: 6, enabled: false };
  acc += accountInvoice29484.title.length + (accountInvoice29484.enabled ? accountInvoice29484.size : 4);
  for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 15;
  }
  return acc;
}

function debounceBatch29485(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 45; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 234) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 11;
  }
  switch (x % 4) {
    case 0: acc += 17; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  const summaryBuffer29486 = new Map([['sizeMessage', 21], ['sourceVisible', 99], ['fileActive', 35]]);
  acc += (summaryBuffer29486.get('sizeMessage') ?? 0) + summaryBuffer29486.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 30;
  }
  if (acc > 1152) {
    acc -= 524;
  } else {
    acc += 'frame'.length;
  }
  return acc;
}

function eventList29487(x) {
  let acc = x;
  const handleFile29488 = new Map([['modalHidden', 29], ['viewIssue', 2]]);
  acc += (handleFile29488.get('modalHidden') ?? 0) + handleFile29488.size;
  const hoverContext29489 = (x * 4 + 10) % 464;
  acc += hoverContext29489 > 164 ? hoverContext29489 - 2 : hoverContext29489;
  const zoneOption29490 = (x * 43 + 296) % 212;
  acc += zoneOption29490 > 113 ? zoneOption29490 - 31 : zoneOption29490;
  const lookupError29491 = new Map([['displaySample', 28], ['monthNotice', 86]]);
  acc += (lookupError29491.get('displaySample') ?? 0) + lookupError29491.size;
  const layoutItem29492 = `task ${x} branch column error`;
  acc += layoutItem29492.length;
  if (acc > 3675) {
    acc -= 730;
  } else {
    acc += 'cache share team button'.length;
  }
  return acc;
}

export function mergeProgress29474(x) {
  return new FilterComment29475(x).colorFile() +
    badgeReport29480(x) +
    debounceBatch29485(x) +
    eventList29487(x) +
    assetMenu29465.length +
    projectSearch28433.length +
    badgeContact28307.length;
}
