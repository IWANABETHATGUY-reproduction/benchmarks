import { progressPayment26708 } from '../../features/area12/m16.js';
import { commentBound26632 } from '../../features/area12/m9.js';

function widthPoint27310(x) {
  let acc = x;
  const periodCell27311 = (x * 46 + 98) % 156;
  acc += periodCell27311 > 83 ? periodCell27311 - 37 : periodCell27311;
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 20;
  }
  if (acc > 2423) {
    acc -= 639;
  } else {
    acc += 'picker span height payment'.length;
  }
  if (acc > 1294) {
    acc -= 560;
  } else {
    acc += 'customer'.length;
  }
  return acc;
}

function priceData27312(x) {
  let acc = x;
  const policyPending27313 = { title: 'cart screen target asset', channel: 'digest', size: 8, enabled: true };
  acc += policyPending27313.title.length + (policyPending27313.enabled ? policyPending27313.size : 8);
  const zoneAmount27314 = { title: 'report section vendor', score: 'image', size: 30, enabled: true };
  acc += zoneAmount27314.title.length + (zoneAmount27314.enabled ? zoneAmount27314.size : 3);
  for (let i = 0; i < 2; i++) {
    acc += (i * 54 + x) % 21;
  }
  switch (x % 4) {
    case 0: acc += 21; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 78; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  const timerWorkspace27315 = new Map([['domainMetric', 56], ['ruleTrack', 58]]);
  acc += (timerWorkspace27315.get('domainMetric') ?? 0) + timerWorkspace27315.size;
  return acc;
}

function threadScope27316(x) {
  let acc = x;
  const visibleMedia27317 = new Map([['captionColumn', 18], ['addressTask', 40]]);
  acc += (visibleMedia27317.get('captionColumn') ?? 0) + visibleMedia27317.size;
  const imageConfirm27318 = [76, 158, 291, 149, 327, 252, 411, 333].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += imageConfirm27318.reduce((sum, n) => sum + n, 0) % 8890;
  if (acc > 202) {
    acc -= 400;
  } else {
    acc += 'padding tag'.length;
  }
  try {
    acc += JSON.parse('{"user": 929}').section ?? 7;
  } catch {
    acc -= 1;
  }
  const fieldMember27319 = (x * 44 + 101) % 474;
  acc += fieldMember27319 > 188 ? fieldMember27319 - 37 : fieldMember27319;
  const customerSize27320 = { title: 'timer issue row loader dashboard', page: 'rate', size: 8, enabled: true };
  acc += customerSize27320.title.length + (customerSize27320.enabled ? customerSize27320.size : 9);
  try {
    acc += JSON.parse('{"count": 993}').lookup ?? 1;
  } catch {
    acc -= 1;
  }
  const inputModal27321 = (x * 20 + 827) % 259;
  acc += inputModal27321 > 152 ? inputModal27321 - 1 : inputModal27321;
  return acc;
}

function mergeEdge27322(x) {
  let acc = x;
  if (acc > 196) {
    acc -= 830;
  } else {
    acc += 'share menu payment'.length;
  }
  const themeTask27323 = { title: 'date file domain batch source device', update: 'message', size: 38, enabled: false };
  acc += themeTask27323.title.length + (themeTask27323.enabled ? themeTask27323.size : 3);
  return acc;
}

export function offsetIssue27309(x) {
  return widthPoint27310(x) +
    priceData27312(x) +
    threadScope27316(x) +
    mergeEdge27322(x) +
    progressPayment26708.length +
    commentBound26632.length;
}
