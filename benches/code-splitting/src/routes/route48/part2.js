import { localeLookup13039 } from './part3.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { taskSearch12851 } from '../../features/area4/m31.js';
import { offsetPending12864 } from '../../features/area4/m33.js';
import { toggleFormat2352 } from '../../common/2/m117.js';

function scheduleOrder13051(x) {
  let acc = x;
  const featureWorkspace13052 = { title: 'city mode role document shift role', preview: 'vendor', size: 42, enabled: true };
  acc += featureWorkspace13052.title.length + (featureWorkspace13052.enabled ? featureWorkspace13052.size : 6);
  const valueRegion13053 = (x * 45 + 236) % 360;
  acc += valueRegion13053 > 184 ? valueRegion13053 - 30 : valueRegion13053;
  const invoiceHistory13054 = { title: 'editor locale input quota modal', pending: 'close', size: 59, enabled: false };
  acc += invoiceHistory13054.title.length + (invoiceHistory13054.enabled ? invoiceHistory13054.size : 2);
  const branchVendor13055 = { title: 'audit editor window queue share padding', cursor: 'search', size: 29, enabled: false };
  acc += branchVendor13055.title.length + (branchVendor13055.enabled ? branchVendor13055.size : 6);
  const documentRange13056 = (x * 40 + 379) % 201;
  acc += documentRange13056 > 166 ? documentRange13056 - 48 : documentRange13056;
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 29;
  }
  const panelMedia13057 = [156, 112, 44, 278, 439, 197, 289, 166].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += panelMedia13057.reduce((sum, n) => sum + n, 0) % 4214;
  const resultQuery13058 = `config ${x} primary device view dashboard`;
  acc += resultQuery13058.length;
  return acc;
}

class EditorStyle13059 {
  constructor(x) {
    this.x = x;
  }
  optionTicket() {
    const x = this.x;
    let acc = x;
    const editorReview13060 = `channel comment ${x} check data client title param`;
  acc += editorReview13060.length;
    const limitFormat13061 = `folder ${x} display padding digest event workspace`;
  acc += limitFormat13061.length;
    try {
    acc += JSON.parse('{"history": 775}').feature ?? 1;
  } catch {
    acc -= 1;
  }
    switch (x % 4) {
    case 0: acc += 36; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 23) >>> 0;
  }
    acc += this.invoiceStyle();
    return acc;
  }
  invoiceStyle() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"asset": 404}').share ?? 8;
  } catch {
    acc -= 1;
  }
    const deleteCheck13062 = (x * 66 + 164) % 167;
  acc += deleteCheck13062 > 168 ? deleteCheck13062 - 8 : deleteCheck13062;
    for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 11;
  }
    const assetNumber13063 = new Map([['resultPrice', 98], ['calendarHistory', 90], ['documentActive', 92], ['drawerEmail', 44], ['edgeMetric', 86]]);
  acc += (assetNumber13063.get('resultPrice') ?? 0) + assetNumber13063.size;
    return acc;
  }
}

function commitMember13064(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 32 + x) % 10;
  }
  return acc;
}

export function pageColor13050(x) {
  return scheduleOrder13051(x) +
    new EditorStyle13059(x).optionTicket() +
    commitMember13064(x) +
    localeLookup13039.length +
    buttonConfig12381.length +
    groupContact12372.length +
    taskSearch12851.length +
    offsetPending12864.length +
    toggleFormat2352.length;
}
