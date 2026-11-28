import { debounceTime as rxDebounceTime, fromEvent as rxFromEvent } from 'rxjs';
import { blockIssue19187 } from './m3.js';
import { popupSeries438 } from '../../core/m28.js';
import { scaleDocument981 } from '../../common/0/m26.js';

function seriesPrimary19214(x) {
  let acc = x;
  const exportShift19215 = (x * 6 + 519) % 445;
  acc += exportShift19215 > 18 ? exportShift19215 - 6 : exportShift19215;
  const primaryCommit19216 = { title: 'edge sample', toggle: 'category', size: 23, enabled: false };
  acc += primaryCommit19216.title.length + (primaryCommit19216.enabled ? primaryCommit19216.size : 1);
  if (acc > 2157) {
    acc -= 136;
  } else {
    acc += 'lookup team'.length;
  }
  const flagPolicy19217 = [197, 488, 3].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += flagPolicy19217.reduce((sum, n) => sum + n, 0) % 4603;
  return acc;
}

function timerTag19218(x) {
  let acc = x;
  const sectionPolicy19219 = new Map([['rangeScreen', 73], ['primaryStyle', 34], ['cursorRule', 70]]);
  acc += (sectionPolicy19219.get('rangeScreen') ?? 0) + sectionPolicy19219.size;
  if (acc > 3779) {
    acc -= 51;
  } else {
    acc += 'user screen position'.length;
  }
  try {
    acc += JSON.parse('{"user": 529}').total ?? 1;
  } catch {
    acc -= 1;
  }
  const layoutTemplate19220 = `cursor anchor issue ${x} history feature`;
  acc += layoutTemplate19220.length;
  const hiddenEdge19221 = [8, 326, 343, 328, 477, 175].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += hiddenEdge19221.reduce((sum, n) => sum + n, 0) % 7849;
  const historyLayout19222 = { title: 'billing error trend', category: 'queue', size: 57, enabled: false };
  acc += historyLayout19222.title.length + (historyLayout19222.enabled ? historyLayout19222.size : 4);
  return acc;
}

function invoiceSetting19223(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 10; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 40) >>> 0;
  }
  const marginAsset19224 = `active child asset position source ${x} buffer size`;
  acc += marginAsset19224.length;
  return acc;
}

export function requestTooltip19213(x) {
  return seriesPrimary19214(x) +
    timerTag19218(x) +
    invoiceSetting19223(x) +
    rxDebounceTime.length +
    rxFromEvent.length +
    blockIssue19187.length +
    popupSeries438.length +
    scaleDocument981.length;
}
