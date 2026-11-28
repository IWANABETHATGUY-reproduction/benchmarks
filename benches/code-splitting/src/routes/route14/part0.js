import { dateFilter8159 } from './part1.js';
import { flagStep7352 } from '../../features/area1/m2.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function supportUser8181(x) {
  let acc = x;
  if (acc > 2740) {
    acc -= 405;
  } else {
    acc += 'context color'.length;
  }
  try {
    acc += JSON.parse('{"tag": 149}').hidden ?? 5;
  } catch {
    acc -= 1;
  }
  const projectHandle8182 = `detail contact upload footer ${x} count score loader stream`;
  acc += projectHandle8182.length;
  const cartLoader8183 = { title: 'account update', order: 'panel', size: 8, enabled: true };
  acc += cartLoader8183.title.length + (cartLoader8183.enabled ? cartLoader8183.size : 3);
  if (acc > 4620) {
    acc -= 368;
  } else {
    acc += 'asset picker drawer'.length;
  }
  return acc;
}

function modeStyle8184(x) {
  let acc = x;
  const zoneZone8185 = `share buffer ${x} event version apply picker`;
  acc += zoneZone8185.length;
  return acc;
}

export function windowContext8180(x) {
  return supportUser8181(x) +
    modeStyle8184(x) +
    dateFilter8159.length +
    flagStep7352.length +
    paymentIcon7330.length +
    cartCategory631.length;
}
