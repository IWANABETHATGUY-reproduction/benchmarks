import { flagFolder6759 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { expandFeature24 } from '../../core/m2.js';

function planContext6807(x) {
  let acc = x;
  const colorBlock6808 = new Map([['domainIndex', 72], ['filterMember', 78]]);
  acc += (colorBlock6808.get('domainIndex') ?? 0) + colorBlock6808.size;
  const activeAmount6809 = new Map([['toggleBuffer', 48], ['anchorDigest', 75]]);
  acc += (activeAmount6809.get('toggleBuffer') ?? 0) + activeAmount6809.size;
  const modeRow6810 = `collapse ${x} rate cluster`;
  acc += modeRow6810.length;
  try {
    acc += JSON.parse('{"folder": 937}').tag ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 10 + x) % 25;
  }
  return acc;
}

export function menuWindow6806(x) {
  return planContext6807(x) +
    flagFolder6759.length +
    auditLimit0.length +
    expandFeature24.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return menuWindow6806(x) + widget.default(x);
}
