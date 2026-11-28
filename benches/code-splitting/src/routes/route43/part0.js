import { regionResult11894 } from './part1.js';
import { channelCache10590 } from '../../features/area3/m2.js';
import { drawerAction10672 } from '../../features/area3/m5.js';
import { auditLimit0 } from '../../core/m0.js';

function actionBranch11912(x) {
  let acc = x;
  const toggleCheck11913 = { title: 'shift merge modal icon pixel account', model: 'filter', size: 42, enabled: false };
  acc += toggleCheck11913.title.length + (toggleCheck11913.enabled ? toggleCheck11913.size : 8);
  const parentData11914 = new Map([['pickerIcon', 12], ['modeCount', 80], ['chartPage', 97]]);
  acc += (parentData11914.get('pickerIcon') ?? 0) + parentData11914.size;
  switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  const reportPrimary11915 = `anchor scope ${x} amount upload audit mode progress`;
  acc += reportPrimary11915.length;
  try {
    acc += JSON.parse('{"entry": 417}').page ?? 6;
  } catch {
    acc -= 1;
  }
  const sizeOption11916 = { title: 'view feature support rule file', digest: 'folder', size: 36, enabled: true };
  acc += sizeOption11916.title.length + (sizeOption11916.enabled ? sizeOption11916.size : 2);
  const taskChannel11917 = `hidden token ${x} support score header history`;
  acc += taskChannel11917.length;
  return acc;
}

export function listFlag11911(x) {
  return actionBranch11912(x) +
    regionResult11894.length +
    channelCache10590.length +
    drawerAction10672.length +
    auditLimit0.length;
}
