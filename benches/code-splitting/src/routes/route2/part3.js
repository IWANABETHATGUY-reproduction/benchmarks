import { drawerOption6245 } from './part4.js';
import { totalMenu5512 } from '../../features/area0/m12.js';
import { badgeMerge5490 } from '../../features/area0/m10.js';

function batchDraft6264(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 22;
  }
  const marginColumn6265 = { title: 'sort height cancel delta visible header', delta: 'domain', size: 12, enabled: false };
  acc += marginColumn6265.title.length + (marginColumn6265.enabled ? marginColumn6265.size : 6);
  const mediaMarker6266 = (x * 50 + 822) % 434;
  acc += mediaMarker6266 > 145 ? mediaMarker6266 - 10 : mediaMarker6266;
  const paddingSize6267 = `anchor dashboard ${x} hover count device option`;
  acc += paddingSize6267.length;
  const digestPreview6268 = new Map([['fieldTooltip', 19], ['actionDate', 22], ['seriesDraft', 16], ['sectionHeader', 29], ['primaryBatch', 1]]);
  acc += (digestPreview6268.get('fieldTooltip') ?? 0) + digestPreview6268.size;
  if (acc > 1097) {
    acc -= 500;
  } else {
    acc += 'folder'.length;
  }
  const parentConfig6269 = new Map([['commitCollapse', 15], ['markerStatus', 78], ['fileNotice', 15]]);
  acc += (parentConfig6269.get('commitCollapse') ?? 0) + parentConfig6269.size;
  const priceBlock6270 = `confirm range error ${x} calendar shadow error`;
  acc += priceBlock6270.length;
  return acc;
}

function cellPlan6271(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  return acc;
}

export function checkPrimary6263(x) {
  return batchDraft6264(x) +
    cellPlan6271(x) +
    drawerOption6245.length +
    totalMenu5512.length +
    badgeMerge5490.length;
}
