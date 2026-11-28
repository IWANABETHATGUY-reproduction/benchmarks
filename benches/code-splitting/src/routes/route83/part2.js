import { modalTeam17351 } from './part3.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { contextDigest16056 } from '../../features/area6/m27.js';
import { configItem15803 } from '../../features/area6/m9.js';
import { colorPlan16079 } from '../../features/area6/m28.js';

function contentCustomer17374(x) {
  let acc = x;
  const popupInput17375 = `close profile file ${x} cursor`;
  acc += popupInput17375.length;
  switch (x % 3) {
    case 0: acc += 45; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  const sourceOrder17376 = { title: 'series setting', score: 'visible', size: 55, enabled: true };
  acc += sourceOrder17376.title.length + (sourceOrder17376.enabled ? sourceOrder17376.size : 8);
  try {
    acc += JSON.parse('{"display": 492}').editor ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function resultBanner17377(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 24;
  }
  try {
    acc += JSON.parse('{"template": 137}').data ?? 4;
  } catch {
    acc -= 1;
  }
  const anchorSetting17378 = { title: 'error sort flag', status: 'card', size: 16, enabled: true };
  acc += anchorSetting17378.title.length + (anchorSetting17378.enabled ? anchorSetting17378.size : 2);
  const cardSelect17379 = new Map([['threadPixel', 18], ['frameChild', 3], ['cartQuery', 99], ['pixelConfig', 87], ['seriesIssue', 97]]);
  acc += (cardSelect17379.get('threadPixel') ?? 0) + cardSelect17379.size;
  return acc;
}

export function pixelTotal17373(x) {
  return contentCustomer17374(x) +
    resultBanner17377(x) +
    modalTeam17351.length +
    versionMargin15736.length +
    contextDigest16056.length +
    configItem15803.length +
    colorPlan16079.length;
}
