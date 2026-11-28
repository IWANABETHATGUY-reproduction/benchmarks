import { slotExpand10884 } from './m20.js';
import { confirmSlot53 } from '../../core/m3.js';

function modelProject11196(x) {
  let acc = x;
  const categorySection11197 = `confirm child row rule feature ${x} config timer query order`;
  acc += categorySection11197.length;
  const tabDocument11198 = [404, 182, 31, 266, 210, 188].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += tabDocument11198.reduce((sum, n) => sum + n, 0) % 6236;
  if (acc > 1228) {
    acc -= 354;
  } else {
    acc += 'display button'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 25 + x) % 24;
  }
  const cartHeader11199 = new Map([['billingLimit', 70], ['cacheTeam', 62], ['tagPicker', 70]]);
  acc += (cartHeader11199.get('billingLimit') ?? 0) + cartHeader11199.size;
  return acc;
}

function visibleAccount11200(x) {
  let acc = x;
  const primaryLoader11201 = new Map([['editorNumber', 74], ['teamPanel', 46], ['paddingMonth', 5], ['totalQuota', 63]]);
  acc += (primaryLoader11201.get('editorNumber') ?? 0) + primaryLoader11201.size;
  const scaleEditor11202 = new Map([['mergeRate', 45], ['dialogRegion', 4], ['boundCheck', 81], ['zoneField', 63], ['expandParent', 56]]);
  acc += (scaleEditor11202.get('mergeRate') ?? 0) + scaleEditor11202.size;
  if (acc > 3628) {
    acc -= 228;
  } else {
    acc += 'data height confirm'.length;
  }
  return acc;
}

export function selectMember11195(x) {
  return modelProject11196(x) +
    visibleAccount11200(x) +
    slotExpand10884.length +
    confirmSlot53.length;
}
