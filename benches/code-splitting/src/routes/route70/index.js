import { imageRoute15636 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function tokenError15651(x) {
  let acc = x;
  const visibleHidden15652 = new Map([['totalMarker', 91], ['branchSetting', 7], ['menuDelta', 6], ['windowHandle', 59]]);
  acc += (visibleHidden15652.get('totalMarker') ?? 0) + visibleHidden15652.size;
  try {
    acc += JSON.parse('{"session": 470}').range ?? 4;
  } catch {
    acc -= 1;
  }
  const versionBorder15653 = (x * 52 + 603) % 233;
  acc += versionBorder15653 > 77 ? versionBorder15653 - 25 : versionBorder15653;
  const digestSpan15654 = `delete ${x} rule data locale`;
  acc += digestSpan15654.length;
  switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  return acc;
}

export function emailPosition15650(x) {
  return tokenError15651(x) +
    imageRoute15636.length +
    sizeCell8.length +
    auditLimit0.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return emailPosition15650(x) + widget.default(x);
}
