import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../0/m0.js';

class SourceWidth2624 {
  constructor(x) {
    this.x = x;
  }
  draftCategory() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"focus": 209}').email ?? 3;
  } catch {
    acc -= 1;
  }
    const positionFooter2625 = new Map([['batchProfile', 57], ['resultChannel', 66], ['cacheInput', 43], ['calendarNotice', 24]]);
  acc += (positionFooter2625.get('batchProfile') ?? 0) + positionFooter2625.size;
    switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 70) >>> 0;
  }
    return acc;
  }
}

function activeMember2626(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 44 + x) % 14;
  }
  try {
    acc += JSON.parse('{"pending": 925}').limit ?? 9;
  } catch {
    acc -= 1;
  }
  const debounceBadge2627 = { title: 'theme thread action', focus: 'delete', size: 45, enabled: true };
  acc += debounceBadge2627.title.length + (debounceBadge2627.enabled ? debounceBadge2627.size : 5);
  for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 30;
  }
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 16; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  const queryRoute2628 = [3, 56, 83, 156, 200, 469, 48, 92].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += queryRoute2628.reduce((sum, n) => sum + n, 0) % 818;
  return acc;
}

function groupDraft2629(x) {
  let acc = x;
  const shadowRequest2630 = `total locale contact route margin ${x} document rate sheet vendor role`;
  acc += shadowRequest2630.length;
  return acc;
}

export function inputValue2623(x) {
  return new SourceWidth2624(x).draftCategory() +
    activeMember2626(x) +
    groupDraft2629(x) +
    sizeCell8.length +
    cartCategory631.length;
}
