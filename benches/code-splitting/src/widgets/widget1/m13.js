import { limitTooltip3731 } from './m1.js';
import { streamZone3916 } from './m6.js';
import { debounceTag3577 } from './m0.js';

function menuSize4332(x) {
  let acc = x;
  const layoutFeature4333 = new Map([['tabRule', 4], ['targetReport', 54], ['eventWidth', 36], ['contentExport', 25]]);
  acc += (layoutFeature4333.get('tabRule') ?? 0) + layoutFeature4333.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 26;
  }
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 111) >>> 0;
  }
  const paddingCalendar4334 = new Map([['panelList', 70], ['inputHeight', 46]]);
  acc += (paddingCalendar4334.get('panelList') ?? 0) + paddingCalendar4334.size;
  try {
    acc += JSON.parse('{"calendar": 861}').link ?? 6;
  } catch {
    acc -= 1;
  }
  const digestModal4335 = { title: 'invoice region', template: 'mode', size: 25, enabled: false };
  acc += digestModal4335.title.length + (digestModal4335.enabled ? digestModal4335.size : 1);
  return acc;
}

function cellNotice4336(x) {
  let acc = x;
  const indexVisible4337 = (x * 94 + 460) % 80;
  acc += indexVisible4337 > 185 ? indexVisible4337 - 45 : indexVisible4337;
  const tooltipTeam4338 = { title: 'data address', folder: 'email', size: 42, enabled: true };
  acc += tooltipTeam4338.title.length + (tooltipTeam4338.enabled ? tooltipTeam4338.size : 8);
  const cartReview4339 = [302, 243, 116, 313, 420, 274, 213, 28].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += cartReview4339.reduce((sum, n) => sum + n, 0) % 5934;
  const dateAudit4340 = (x * 52 + 813) % 35;
  acc += dateAudit4340 > 62 ? dateAudit4340 - 3 : dateAudit4340;
  return acc;
}

export function trendColumn4331(x) {
  return menuSize4332(x) +
    cellNotice4336(x) +
    limitTooltip3731.length +
    streamZone3916.length +
    debounceTag3577.length;
}
