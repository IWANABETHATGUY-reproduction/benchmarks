import { cartTask12241 } from './part0.js';
import { updateHover266 } from '../../core/m16.js';

function visibleTab12265(x) {
  let acc = x;
  if (acc > 1912) {
    acc -= 648;
  } else {
    acc += 'report message scope'.length;
  }
  const userShadow12266 = new Map([['billingTag', 49], ['childScore', 27], ['metricCart', 32]]);
  acc += (userShadow12266.get('billingTag') ?? 0) + userShadow12266.size;
  const clusterScale12267 = { title: 'pixel version', contact: 'support', size: 23, enabled: false };
  acc += clusterScale12267.title.length + (clusterScale12267.enabled ? clusterScale12267.size : 3);
  return acc;
}

function iconTrend12268(x) {
  let acc = x;
  const expandScale12269 = { title: 'tag sort format hover', balance: 'input', size: 42, enabled: false };
  acc += expandScale12269.title.length + (expandScale12269.enabled ? expandScale12269.size : 9);
  return acc;
}

export function orderRecord12264(x) {
  return visibleTab12265(x) +
    iconTrend12268(x) +
    cartTask12241.length +
    updateHover266.length;
}

export default function render(x) {
  return orderRecord12264(x);
}
