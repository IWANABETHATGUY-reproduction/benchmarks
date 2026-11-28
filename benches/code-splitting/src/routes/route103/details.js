import { emailClient19155 } from '../../features/area8/m1.js';
import { blockIssue19187 } from '../../features/area8/m3.js';
import { displayThread19180 } from '../../features/area8/m2.js';

function actionUpdate20862(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"device": 303}').dashboard ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 1959) {
    acc -= 814;
  } else {
    acc += 'mode'.length;
  }
  const pathLink20863 = { title: 'group input menu caption index', store: 'route', size: 50, enabled: false };
  acc += pathLink20863.title.length + (pathLink20863.enabled ? pathLink20863.size : 3);
  if (acc > 2832) {
    acc -= 469;
  } else {
    acc += 'list'.length;
  }
  try {
    acc += JSON.parse('{"group": 862}').period ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function contextCollapse20861(x) {
  return actionUpdate20862(x) +
    emailClient19155.length +
    blockIssue19187.length +
    displayThread19180.length;
}
