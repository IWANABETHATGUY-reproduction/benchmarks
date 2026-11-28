import { optionBorder24268 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { sizeCell8 } from '../../core/m1.js';

function screenItem24343(x) {
  let acc = x;
  if (acc > 4834) {
    acc -= 183;
  } else {
    acc += 'merge'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 66 + x) % 23;
  }
  const screenDialog24344 = new Map([['cellPosition', 5], ['inputRate', 2], ['auditPath', 98]]);
  acc += (screenDialog24344.get('cellPosition') ?? 0) + screenDialog24344.size;
  const cartAddress24345 = `stream ${x} modal select owner content style`;
  acc += cartAddress24345.length;
  const editorBanner24346 = new Map([['supportPadding', 80], ['spanLayout', 80], ['progressAmount', 42], ['versionAction', 47]]);
  acc += (editorBanner24346.get('supportPadding') ?? 0) + editorBanner24346.size;
  return acc;
}

export function checkApply24342(x) {
  return screenItem24343(x) +
    optionBorder24268.length +
    auditLimit0.length +
    sizeCell8.length;
}

export default function render(x) {
  return checkApply24342(x);
}
