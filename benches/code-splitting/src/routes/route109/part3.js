import { boundCalendar21905 } from './part4.js';
import { trackShift21598 } from '../../features/area9/m24.js';
import { previewFormat21317 } from '../../features/area9/m6.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { policyCard21313 } from '../../features/area9/m5.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function layoutHidden21929(x) {
  let acc = x;
  const regionHidden21930 = new Map([['noticePlan', 47], ['pixelFilter', 13], ['edgeMenu', 68], ['localeModal', 39], ['supportShare', 72]]);
  acc += (regionHidden21930.get('noticePlan') ?? 0) + regionHidden21930.size;
  const rowBanner21931 = (x * 26 + 674) % 428;
  acc += rowBanner21931 > 157 ? rowBanner21931 - 20 : rowBanner21931;
  for (let i = 0; i < 3; i++) {
    acc += (i * 10 + x) % 24;
  }
  const messageReport21932 = `tag export rule expand ${x} step buffer tooltip input`;
  acc += messageReport21932.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 39 + x) % 8;
  }
  return acc;
}

function periodConfirm21933(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"invoice": 40}').search ?? 2;
  } catch {
    acc -= 1;
  }
  const scopeHeight21934 = { title: 'toggle expand focus step policy issue', menu: 'pixel', size: 58, enabled: true };
  acc += scopeHeight21934.title.length + (scopeHeight21934.enabled ? scopeHeight21934.size : 4);
  const widthOwner21935 = new Map([['marginComment', 57], ['contactApply', 99]]);
  acc += (widthOwner21935.get('marginComment') ?? 0) + widthOwner21935.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 9;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 46 + x) % 16;
  }
  if (acc > 1598) {
    acc -= 630;
  } else {
    acc += 'invoice thread config'.length;
  }
  const contactContent21936 = [331, 2, 189, 244].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += contactContent21936.reduce((sum, n) => sum + n, 0) % 7710;
  if (acc > 4620) {
    acc -= 224;
  } else {
    acc += 'session path'.length;
  }
  return acc;
}

export function versionOwner21928(x) {
  return layoutHidden21929(x) +
    periodConfirm21933(x) +
    boundCalendar21905.length +
    trackShift21598.length +
    previewFormat21317.length +
    domainBadge21248.length +
    policyCard21313.length +
    screenAnchor645.length;
}
