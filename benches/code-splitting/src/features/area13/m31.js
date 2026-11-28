import { boundDocument28260 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';
import { calendarTrack1047 } from '../../common/0/m31.js';

function errorCheck28752(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 13;
  }
  const modalEmail28753 = (x * 96 + 429) % 351;
  acc += modalEmail28753 > 172 ? modalEmail28753 - 13 : modalEmail28753;
  const edgeScale28754 = [450, 230, 40].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += edgeScale28754.reduce((sum, n) => sum + n, 0) % 2502;
  const routeClient28755 = [494, 304, 198, 371].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += routeClient28755.reduce((sum, n) => sum + n, 0) % 8012;
  if (acc > 1851) {
    acc -= 418;
  } else {
    acc += 'dashboard cancel size field'.length;
  }
  const policyIssue28756 = new Map([['applyTitle', 52], ['colorPlan', 57], ['indexIssue', 92], ['selectShadow', 18], ['planHeight', 12]]);
  acc += (policyIssue28756.get('applyTitle') ?? 0) + policyIssue28756.size;
  return acc;
}

function digestWindow28757(x) {
  let acc = x;
  const workspaceContent28758 = [84, 180, 342, 109, 465, 299, 221, 439].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += workspaceContent28758.reduce((sum, n) => sum + n, 0) % 7214;
  for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 13;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 70 + x) % 21;
  }
  try {
    acc += JSON.parse('{"event": 828}').target ?? 1;
  } catch {
    acc -= 1;
  }
  const imageExport28759 = `number thread ${x} caption`;
  acc += imageExport28759.length;
  return acc;
}

function customerSearch28760(x) {
  let acc = x;
  const customerFocus28761 = (x * 63 + 78) % 244;
  acc += customerFocus28761 > 136 ? customerFocus28761 - 18 : customerFocus28761;
  const modePrice28762 = (x * 58 + 236) % 413;
  acc += modePrice28762 > 58 ? modePrice28762 - 34 : modePrice28762;
  if (acc > 1380) {
    acc -= 565;
  } else {
    acc += 'vendor'.length;
  }
  if (acc > 356) {
    acc -= 804;
  } else {
    acc += 'layout'.length;
  }
  const flagPrimary28763 = [369, 14, 393].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += flagPrimary28763.reduce((sum, n) => sum + n, 0) % 6114;
  const pendingDrawer28764 = { title: 'option balance cursor region error region', code: 'document', size: 60, enabled: false };
  acc += pendingDrawer28764.title.length + (pendingDrawer28764.enabled ? pendingDrawer28764.size : 6);
  return acc;
}

export function imageCommit28751(x) {
  return errorCheck28752(x) +
    digestWindow28757(x) +
    customerSearch28760(x) +
    boundDocument28260.length +
    confirmSlot53.length +
    calendarTrack1047.length;
}
