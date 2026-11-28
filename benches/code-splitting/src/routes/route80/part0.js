import { auditApply17044 } from './part1.js';
import { calendarCancel16195 } from '../../features/area6/m35.js';
import { trackDate16112 } from '../../features/area6/m30.js';

function captionAsset17064(x) {
  let acc = x;
  const optionScreen17065 = { title: 'hidden option scale', price: 'calendar', size: 30, enabled: false };
  acc += optionScreen17065.title.length + (optionScreen17065.enabled ? optionScreen17065.size : 8);
  const toggleEdge17066 = (x * 19 + 441) % 17;
  acc += toggleEdge17066 > 6 ? toggleEdge17066 - 5 : toggleEdge17066;
  if (acc > 4727) {
    acc -= 118;
  } else {
    acc += 'header'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 17;
  }
  const positionFile17067 = `delete cell ${x} tag index zone summary`;
  acc += positionFile17067.length;
  return acc;
}

function pricePolicy17068(x) {
  let acc = x;
  const toggleData17069 = (x * 10 + 693) % 460;
  acc += toggleData17069 > 94 ? toggleData17069 - 43 : toggleData17069;
  const trendMonth17070 = new Map([['projectPlan', 53], ['eventDrawer', 18], ['windowOwner', 15], ['collapseLimit', 55]]);
  acc += (trendMonth17070.get('projectPlan') ?? 0) + trendMonth17070.size;
  switch (x % 3) {
    case 0: acc += 47; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  return acc;
}

export function optionTab17063(x) {
  return captionAsset17064(x) +
    pricePolicy17068(x) +
    auditApply17044.length +
    calendarCancel16195.length +
    trackDate16112.length;
}
