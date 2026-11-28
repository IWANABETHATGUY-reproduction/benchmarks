import { dateCaption18266 } from './part0.js';
import { layoutMargin119 } from '../../core/m7.js';
import { sizeCell8 } from '../../core/m1.js';

function captionInvoice18284(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 69 + x) % 14;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 13;
  }
  try {
    acc += JSON.parse('{"input": 778}').delta ?? 5;
  } catch {
    acc -= 1;
  }
  const searchDelete18285 = new Map([['configPanel', 72], ['displaySession', 67], ['datePopup', 3], ['visibleDelete', 59], ['reportTag', 62]]);
  acc += (searchDelete18285.get('configPanel') ?? 0) + searchDelete18285.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 17;
  }
  const fieldSample18286 = (x * 23 + 916) % 282;
  acc += fieldSample18286 > 111 ? fieldSample18286 - 20 : fieldSample18286;
  const optionFilter18287 = `data anchor period pixel ${x} drawer support delta`;
  acc += optionFilter18287.length;
  const cacheVisible18288 = (x * 9 + 766) % 272;
  acc += cacheVisible18288 > 185 ? cacheVisible18288 - 11 : cacheVisible18288;
  return acc;
}

function shiftChart18289(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 121) >>> 0;
  }
  return acc;
}

export function hiddenDialog18283(x) {
  return captionInvoice18284(x) +
    shiftChart18289(x) +
    dateCaption18266.length +
    layoutMargin119.length +
    sizeCell8.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return hiddenDialog18283(x);
}
