import { recordCount30907 } from './part6.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { totalUpload640 } from '../../common/0/m1.js';

function borderDraft30941(x) {
  let acc = x;
  const inputBound30942 = `billing collapse button cancel ${x} thread slot card`;
  acc += inputBound30942.length;
  const mediaMerge30943 = (x * 14 + 787) % 180;
  acc += mediaMerge30943 > 70 ? mediaMerge30943 - 1 : mediaMerge30943;
  const clusterCart30944 = new Map([['orderCount', 55], ['domainHistory', 79]]);
  acc += (clusterCart30944.get('orderCount') ?? 0) + clusterCart30944.size;
  try {
    acc += JSON.parse('{"range": 290}').close ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function accountCount30945(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"channel": 648}').feature ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"apply": 230}').sheet ?? 3;
  } catch {
    acc -= 1;
  }
  const childMessage30946 = { title: 'scope dashboard padding issue limit model', preview: 'folder', size: 52, enabled: true };
  acc += childMessage30946.title.length + (childMessage30946.enabled ? childMessage30946.size : 3);
  const emailCount30947 = { title: 'theme total tab pixel', stream: 'apply', size: 10, enabled: true };
  acc += emailCount30947.title.length + (emailCount30947.enabled ? emailCount30947.size : 3);
  const taskSpan30948 = { title: 'range rule', team: 'table', size: 42, enabled: true };
  acc += taskSpan30948.title.length + (taskSpan30948.enabled ? taskSpan30948.size : 8);
  const configPage30949 = `config ${x} preview filter payment`;
  acc += configPage30949.length;
  return acc;
}

export function recordTrend30940(x) {
  return borderDraft30941(x) +
    accountCount30945(x) +
    recordCount30907.length +
    dialogTooltip29882.length +
    accountMetric29926.length +
    totalUpload640.length;
}
