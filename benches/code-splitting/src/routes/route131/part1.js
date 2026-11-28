import { vendorAsset24588 } from './part2.js';
import { ruleMarker23148 } from '../../features/area10/m21.js';
import { selectZone23107 } from '../../features/area10/m17.js';
import { threadStore22866 } from '../../features/area10/m4.js';
import { layoutMargin119 } from '../../core/m7.js';

function shiftDashboard24593(x) {
  let acc = x;
  if (acc > 579) {
    acc -= 296;
  } else {
    acc += 'task calendar select'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 13;
  }
  const paddingParam24594 = `device mode expand customer ${x} close bound record merge chart`;
  acc += paddingParam24594.length;
  const styleBorder24595 = new Map([['modeToggle', 14], ['planSetting', 63]]);
  acc += (styleBorder24595.get('modeToggle') ?? 0) + styleBorder24595.size;
  const badgeLink24596 = (x * 19 + 722) % 258;
  acc += badgeLink24596 > 129 ? badgeLink24596 - 12 : badgeLink24596;
  const badgeStore24597 = new Map([['mergeLayout', 10], ['eventRoute', 0]]);
  acc += (badgeStore24597.get('mergeLayout') ?? 0) + badgeStore24597.size;
  switch (x % 5) {
    case 0: acc += 55; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  const amountDocument24598 = { title: 'banner list header', index: 'format', size: 49, enabled: true };
  acc += amountDocument24598.title.length + (amountDocument24598.enabled ? amountDocument24598.size : 7);
  if (acc > 723) {
    acc -= 263;
  } else {
    acc += 'popup target edge'.length;
  }
  return acc;
}

function streamQuota24599(x) {
  let acc = x;
  if (acc > 1623) {
    acc -= 756;
  } else {
    acc += 'query pixel'.length;
  }
  const digestStyle24600 = [338, 463, 257, 2].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += digestStyle24600.reduce((sum, n) => sum + n, 0) % 4353;
  const deviceRule24601 = `domain column media cache ${x} section toggle`;
  acc += deviceRule24601.length;
  const zoneTrack24602 = `tooltip address order ${x} trend`;
  acc += zoneTrack24602.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 7;
  }
  return acc;
}

function labelTab24603(x) {
  let acc = x;
  const zoneEvent24604 = `profile account width tooltip delta ${x} confirm sort`;
  acc += zoneEvent24604.length;
  if (acc > 1484) {
    acc -= 200;
  } else {
    acc += 'result edge action'.length;
  }
  const borderQueue24605 = { title: 'summary cancel code span digest', review: 'collapse', size: 17, enabled: false };
  acc += borderQueue24605.title.length + (borderQueue24605.enabled ? borderQueue24605.size : 2);
  const regionMedia24606 = [27, 63, 64, 441, 57, 446, 70, 391].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += regionMedia24606.reduce((sum, n) => sum + n, 0) % 9718;
  if (acc > 3252) {
    acc -= 359;
  } else {
    acc += 'tooltip customer'.length;
  }
  return acc;
}

function sourceTarget24607(x) {
  let acc = x;
  if (acc > 389) {
    acc -= 82;
  } else {
    acc += 'total thread'.length;
  }
  switch (x % 4) {
    case 0: acc += 20; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 32; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  const themeSelect24608 = new Map([['spanBuffer', 0], ['addressHistory', 19], ['paddingBatch', 92]]);
  acc += (themeSelect24608.get('spanBuffer') ?? 0) + themeSelect24608.size;
  switch (x % 4) {
    case 0: acc += 27; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  const configRow24609 = `screen cluster contact ${x} price color setting limit drawer`;
  acc += configRow24609.length;
  const mediaPadding24610 = { title: 'audit step', calendar: 'thread', size: 14, enabled: true };
  acc += mediaPadding24610.title.length + (mediaPadding24610.enabled ? mediaPadding24610.size : 6);
  if (acc > 2437) {
    acc -= 349;
  } else {
    acc += 'expand apply order'.length;
  }
  return acc;
}

function edgeUpdate24611(x) {
  let acc = x;
  const categorySearch24612 = (x * 90 + 342) % 490;
  acc += categorySearch24612 > 133 ? categorySearch24612 - 15 : categorySearch24612;
  const primaryEntry24613 = [222, 394, 487, 337, 179, 30, 345].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += primaryEntry24613.reduce((sum, n) => sum + n, 0) % 4186;
  const bufferBalance24614 = [218, 452, 22, 344].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += bufferBalance24614.reduce((sum, n) => sum + n, 0) % 4477;
  return acc;
}

export function folderAnchor24592(x) {
  return shiftDashboard24593(x) +
    streamQuota24599(x) +
    labelTab24603(x) +
    sourceTarget24607(x) +
    edgeUpdate24611(x) +
    vendorAsset24588.length +
    ruleMarker23148.length +
    selectZone23107.length +
    threadStore22866.length +
    layoutMargin119.length;
}
