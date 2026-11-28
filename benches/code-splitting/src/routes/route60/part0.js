import { confirmCell14613 } from './part1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { documentTitle14152 } from '../../features/area5/m10.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { calendarOffset14066 } from '../../features/area5/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function popupEdge14618(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 29;
  }
  if (acc > 3864) {
    acc -= 943;
  } else {
    acc += 'modal badge schedule'.length;
  }
  const streamSupport14619 = { title: 'queue issue email span', account: 'rate', size: 42, enabled: false };
  acc += streamSupport14619.title.length + (streamSupport14619.enabled ? streamSupport14619.size : 8);
  return acc;
}

function indexColor14620(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"channel": 289}').confirm ?? 2;
  } catch {
    acc -= 1;
  }
  const indexEvent14621 = `link rate hidden ${x} scale review table`;
  acc += indexEvent14621.length;
  if (acc > 2610) {
    acc -= 362;
  } else {
    acc += 'role point data'.length;
  }
  const badgeCode14622 = (x * 73 + 211) % 396;
  acc += badgeCode14622 > 102 ? badgeCode14622 - 42 : badgeCode14622;
  const dateDebounce14623 = `tag toggle footer flag ${x} field config`;
  acc += dateDebounce14623.length;
  const anchorRoute14624 = (x * 15 + 931) % 96;
  acc += anchorRoute14624 > 155 ? anchorRoute14624 - 17 : anchorRoute14624;
  const assetRequest14625 = { title: 'marker quota batch menu', border: 'review', size: 44, enabled: true };
  acc += assetRequest14625.title.length + (assetRequest14625.enabled ? assetRequest14625.size : 1);
  for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 31;
  }
  const cancelEmail14626 = { title: 'delete event domain', anchor: 'icon', size: 39, enabled: true };
  acc += cancelEmail14626.title.length + (cancelEmail14626.enabled ? cancelEmail14626.size : 9);
  return acc;
}

function markerTarget14627(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 94; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  return acc;
}

export function bannerIssue14617(x) {
  return popupEdge14618(x) +
    indexColor14620(x) +
    markerTarget14627(x) +
    confirmCell14613.length +
    toggleStep14000.length +
    documentTitle14152.length +
    domainFilter14037.length +
    calendarOffset14066.length +
    cartCategory631.length;
}
