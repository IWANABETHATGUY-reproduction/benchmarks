import { targetCursor30067 } from '../../features/area14/m14.js';
import { filterChart29888 } from '../../features/area14/m1.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';

function addressRoute30661(x) {
  let acc = x;
  const rangeHandle30662 = { title: 'dashboard client collapse report height', slot: 'apply', size: 37, enabled: true };
  acc += rangeHandle30662.title.length + (rangeHandle30662.enabled ? rangeHandle30662.size : 9);
  for (let i = 0; i < 2; i++) {
    acc += (i * 61 + x) % 29;
  }
  const memberWindow30663 = [433, 145, 461, 324, 112].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += memberWindow30663.reduce((sum, n) => sum + n, 0) % 9194;
  const recordSize30664 = `link parent dashboard ${x} vendor`;
  acc += recordSize30664.length;
  switch (x % 3) {
    case 0: acc += 12; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  return acc;
}

class FilePopup30665 {
  constructor(x) {
    this.x = x;
  }
  tagSample() {
    const x = this.x;
    let acc = x;
    const marginQueue30666 = (x * 68 + 207) % 111;
  acc += marginQueue30666 > 132 ? marginQueue30666 - 39 : marginQueue30666;
    if (acc > 2876) {
    acc -= 107;
  } else {
    acc += 'step margin vendor session'.length;
  }
    try {
    acc += JSON.parse('{"entry": 711}').media ?? 1;
  } catch {
    acc -= 1;
  }
    switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 170) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 20;
  }
    acc += this.shiftContent();
    return acc;
  }
  shiftContent() {
    const x = this.x;
    let acc = x;
    const sectionCollapse30667 = `color block digest owner ${x} folder option payment frame number`;
  acc += sectionCollapse30667.length;
    if (acc > 3540) {
    acc -= 765;
  } else {
    acc += 'contact'.length;
  }
    const domainStore30668 = { title: 'toggle footer step status title', row: 'metric', size: 51, enabled: false };
  acc += domainStore30668.title.length + (domainStore30668.enabled ? domainStore30668.size : 6);
    switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 120) >>> 0;
  }
    if (acc > 2242) {
    acc -= 580;
  } else {
    acc += 'zone policy list'.length;
  }
    return acc;
  }
}

function clientDelta30669(x) {
  let acc = x;
  const domainCart30670 = [439, 62, 220].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += domainCart30670.reduce((sum, n) => sum + n, 0) % 9541;
  return acc;
}

export function editorParam30660(x) {
  return addressRoute30661(x) +
    new FilePopup30665(x).tagSample() +
    clientDelta30669(x) +
    targetCursor30067.length +
    filterChart29888.length +
    dialogTooltip29882.length;
}
