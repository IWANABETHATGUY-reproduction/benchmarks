import { throttle as loThrottle, debounce as loDebounce } from 'lodash-es';
import { badgeMerge5490 } from './m10.js';
import { scheduleEditor116 } from '../../core/m6.js';
import { positionCount2689 } from '../../common/2/m145.js';

function totalLoader5688(x) {
  let acc = x;
  const clientScreen5689 = `city padding header share ${x} config batch document pending track`;
  acc += clientScreen5689.length;
  const positionBalance5690 = (x * 7 + 595) % 276;
  acc += positionBalance5690 > 148 ? positionBalance5690 - 49 : positionBalance5690;
  if (acc > 1833) {
    acc -= 330;
  } else {
    acc += 'input padding'.length;
  }
  try {
    acc += JSON.parse('{"cancel": 915}').cell ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  try {
    acc += JSON.parse('{"summary": 359}').editor ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"link": 948}').customer ?? 7;
  } catch {
    acc -= 1;
  }
  const featureEvent5691 = `pixel rate table ${x} view month`;
  acc += featureEvent5691.length;
  const blockStream5692 = new Map([['modeFeature', 89], ['boundTrack', 91], ['labelPreview', 44]]);
  acc += (blockStream5692.get('modeFeature') ?? 0) + blockStream5692.size;
  return acc;
}

function limitTag5693(x) {
  let acc = x;
  if (acc > 2198) {
    acc -= 591;
  } else {
    acc += 'visible content'.length;
  }
  const trendDate5694 = (x * 18 + 875) % 323;
  acc += trendDate5694 > 9 ? trendDate5694 - 20 : trendDate5694;
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 20;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 21;
  }
  const modeField5695 = [140, 162, 340].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += modeField5695.reduce((sum, n) => sum + n, 0) % 3115;
  return acc;
}

function anchorTimer5696(x) {
  let acc = x;
  if (acc > 4196) {
    acc -= 835;
  } else {
    acc += 'field'.length;
  }
  if (acc > 4556) {
    acc -= 345;
  } else {
    acc += 'badge'.length;
  }
  const sectionAnchor5697 = [387, 296, 224, 327, 193, 251, 350, 455].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += sectionAnchor5697.reduce((sum, n) => sum + n, 0) % 2491;
  const categoryButton5698 = `schedule context ${x} preview icon color hover`;
  acc += categoryButton5698.length;
  const eventApply5699 = { title: 'series icon review series template count', total: 'ticket', size: 5, enabled: false };
  acc += eventApply5699.title.length + (eventApply5699.enabled ? eventApply5699.size : 9);
  switch (x % 5) {
    case 0: acc += 3; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  return acc;
}

export function pixelTable5687(x) {
  return totalLoader5688(x) +
    limitTag5693(x) +
    anchorTimer5696(x) +
    loThrottle.length +
    loDebounce.length +
    badgeMerge5490.length +
    scheduleEditor116.length +
    positionCount2689.length;
}
