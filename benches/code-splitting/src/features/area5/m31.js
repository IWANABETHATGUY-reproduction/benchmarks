import { confirmSlot53 } from '../../core/m3.js';
import { cartCategory631 } from '../../common/0/m0.js';

function badgeCalendar14440(x) {
  let acc = x;
  const versionDrawer14441 = `store caption export ${x} mode position badge client drawer`;
  acc += versionDrawer14441.length;
  const cellDelete14442 = (x * 48 + 683) % 201;
  acc += cellDelete14442 > 140 ? cellDelete14442 - 44 : cellDelete14442;
  const billingDraft14443 = (x * 23 + 468) % 195;
  acc += billingDraft14443 > 196 ? billingDraft14443 - 5 : billingDraft14443;
  const exportDashboard14444 = { title: 'slot policy code metric', task: 'media', size: 57, enabled: true };
  acc += exportDashboard14444.title.length + (exportDashboard14444.enabled ? exportDashboard14444.size : 1);
  for (let i = 0; i < 3; i++) {
    acc += (i * 69 + x) % 26;
  }
  const activeHidden14445 = { title: 'primary modal table task count', device: 'cluster', size: 52, enabled: false };
  acc += activeHidden14445.title.length + (activeHidden14445.enabled ? activeHidden14445.size : 5);
  const summarySection14446 = [159, 329, 388, 89, 34, 149, 473].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += summarySection14446.reduce((sum, n) => sum + n, 0) % 9217;
  return acc;
}

function imageNotice14447(x) {
  let acc = x;
  const activeTeam14448 = { title: 'primary footer track', content: 'store', size: 20, enabled: false };
  acc += activeTeam14448.title.length + (activeTeam14448.enabled ? activeTeam14448.size : 3);
  try {
    acc += JSON.parse('{"source": 493}').branch ?? 9;
  } catch {
    acc -= 1;
  }
  const userMode14449 = `view document cluster tooltip page ${x} issue city column total footer`;
  acc += userMode14449.length;
  try {
    acc += JSON.parse('{"upload": 685}').update ?? 3;
  } catch {
    acc -= 1;
  }
  const expandConfig14450 = { title: 'scope address border shadow sample', image: 'header', size: 15, enabled: true };
  acc += expandConfig14450.title.length + (expandConfig14450.enabled ? expandConfig14450.size : 8);
  return acc;
}

function marginAccount14451(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"position": 157}').sample ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function branchData14439(x) {
  return badgeCalendar14440(x) +
    imageNotice14447(x) +
    marginAccount14451(x) +
    confirmSlot53.length +
    cartCategory631.length;
}
