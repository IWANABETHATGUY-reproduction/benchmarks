import { trackHeader27409 } from './part4.js';
import { userPayment26751 } from '../../features/area12/m19.js';
import { activePage26744 } from '../../features/area12/m18.js';
import { projectEdge26777 } from '../../features/area12/m22.js';
import { cartCategory631 } from '../../common/0/m0.js';

function assetPlan27426(x) {
  let acc = x;
  const metricProgress27427 = { title: 'delete border draft picker index quota', debounce: 'asset', size: 7, enabled: false };
  acc += metricProgress27427.title.length + (metricProgress27427.enabled ? metricProgress27427.size : 2);
  if (acc > 2953) {
    acc -= 556;
  } else {
    acc += 'color tooltip menu'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 7;
  }
  if (acc > 558) {
    acc -= 102;
  } else {
    acc += 'team'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 7;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 14;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 31 + x) % 23;
  }
  return acc;
}

export function pointChart27425(x) {
  return assetPlan27426(x) +
    trackHeader27409.length +
    userPayment26751.length +
    activePage26744.length +
    projectEdge26777.length +
    cartCategory631.length;
}
