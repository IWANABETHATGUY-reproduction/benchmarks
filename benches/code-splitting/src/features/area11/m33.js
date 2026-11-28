import { cacheQuota24700 } from './m7.js';
import { noticeScope24651 } from './m3.js';
import { expandFeature24 } from '../../core/m2.js';

class PageDelete25148 {
  constructor(x) {
    this.x = x;
  }
  contextDelta() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 82; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 86) >>> 0;
  }
    const flagToggle25149 = `contact handle menu ${x} tooltip section account position window`;
  acc += flagToggle25149.length;
    acc += this.bufferHover();
    acc += this.bannerPeriod();
    return acc;
  }
  bufferHover() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 65; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 133) >>> 0;
  }
    try {
    acc += JSON.parse('{"file": 218}').category ?? 1;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  bannerPeriod() {
    const x = this.x;
    let acc = x;
    if (acc > 709) {
    acc -= 203;
  } else {
    acc += 'preview count'.length;
  }
    const inputGroup25150 = { title: 'window modal history preview primary month', month: 'row', size: 45, enabled: true };
  acc += inputGroup25150.title.length + (inputGroup25150.enabled ? inputGroup25150.size : 2);
    return acc;
  }
}

function displayRule25151(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"address": 71}').source ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 92; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  try {
    acc += JSON.parse('{"marker": 262}').close ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"template": 502}').account ?? 8;
  } catch {
    acc -= 1;
  }
  const captionContext25152 = [130, 415, 330].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += captionContext25152.reduce((sum, n) => sum + n, 0) % 4382;
  return acc;
}

function anchorUpload25153(x) {
  let acc = x;
  const reviewSetting25154 = `audit value mode sample ${x} file block`;
  acc += reviewSetting25154.length;
  const footerConfirm25155 = new Map([['pickerPending', 83], ['layoutMessage', 82], ['mergeLookup', 66]]);
  acc += (footerConfirm25155.get('pickerPending') ?? 0) + footerConfirm25155.size;
  return acc;
}

export function edgeTemplate25147(x) {
  return new PageDelete25148(x).contextDelta() +
    displayRule25151(x) +
    anchorUpload25153(x) +
    cacheQuota24700.length +
    noticeScope24651.length +
    expandFeature24.length;
}
