import { planModal18544 } from './part4.js';
import { shiftSize17631 } from '../../features/area7/m8.js';
import { calendarLink17918 } from '../../features/area7/m23.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function channelToken18568(x) {
  let acc = x;
  const borderTheme18569 = [499, 365, 277, 40, 196, 449, 14].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += borderTheme18569.reduce((sum, n) => sum + n, 0) % 9686;
  const popupVendor18570 = { title: 'update editor visible track track', account: 'search', size: 3, enabled: false };
  acc += popupVendor18570.title.length + (popupVendor18570.enabled ? popupVendor18570.size : 8);
  if (acc > 3286) {
    acc -= 312;
  } else {
    acc += 'role rate step row'.length;
  }
  const updateTemplate18571 = `drawer timer sample range ${x} search frame update`;
  acc += updateTemplate18571.length;
  if (acc > 2956) {
    acc -= 257;
  } else {
    acc += 'focus record window'.length;
  }
  try {
    acc += JSON.parse('{"merge": 78}').comment ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 39; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 162) >>> 0;
  }
  const collapseHistory18572 = new Map([['paymentModel', 58], ['editorPreview', 0]]);
  acc += (collapseHistory18572.get('paymentModel') ?? 0) + collapseHistory18572.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 27;
  }
  return acc;
}

function closeMarker18573(x) {
  let acc = x;
  const teamBanner18574 = (x * 7 + 933) % 69;
  acc += teamBanner18574 > 163 ? teamBanner18574 - 18 : teamBanner18574;
  const ownerLocale18575 = (x * 36 + 578) % 133;
  acc += ownerLocale18575 > 63 ? ownerLocale18575 - 43 : ownerLocale18575;
  const groupFlag18576 = `draft point ${x} link delete item`;
  acc += groupFlag18576.length;
  return acc;
}

function sectionParent18577(x) {
  let acc = x;
  const errorQuota18578 = { title: 'media quota input', code: 'caption', size: 44, enabled: false };
  acc += errorQuota18578.title.length + (errorQuota18578.enabled ? errorQuota18578.size : 8);
  try {
    acc += JSON.parse('{"draft": 30}').version ?? 3;
  } catch {
    acc -= 1;
  }
  const parentTask18579 = `target hover locale range ${x} progress card`;
  acc += parentTask18579.length;
  const countBadge18580 = new Map([['recordCollapse', 35], ['userDashboard', 94], ['blockMenu', 2], ['digestImage', 26], ['requestBanner', 14]]);
  acc += (countBadge18580.get('recordCollapse') ?? 0) + countBadge18580.size;
  return acc;
}

export function debounceContent18567(x) {
  return channelToken18568(x) +
    closeMarker18573(x) +
    sectionParent18577(x) +
    planModal18544.length +
    shiftSize17631.length +
    calendarLink17918.length +
    quotaDevice724.length;
}
