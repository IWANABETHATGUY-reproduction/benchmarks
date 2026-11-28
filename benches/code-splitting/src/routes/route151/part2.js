import { numberModal27845 } from './part3.js';
import { commentBound26632 } from '../../features/area12/m9.js';
import { styleRequest26558 } from '../../features/area12/m7.js';
import { progressPayment26708 } from '../../features/area12/m16.js';

function assetDigest27855(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 223) >>> 0;
  }
  const dataEdge27856 = { title: 'tag format header', total: 'plan', size: 56, enabled: false };
  acc += dataEdge27856.title.length + (dataEdge27856.enabled ? dataEdge27856.size : 4);
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 109) >>> 0;
  }
  const categoryDigest27857 = [153, 126, 50, 272].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += categoryDigest27857.reduce((sum, n) => sum + n, 0) % 5687;
  const deleteCollapse27858 = [374, 323, 131, 157, 99, 157, 341, 6].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += deleteCollapse27858.reduce((sum, n) => sum + n, 0) % 7263;
  const memberOffset27859 = new Map([['marginVersion', 48], ['codeDraft', 0]]);
  acc += (memberOffset27859.get('marginVersion') ?? 0) + memberOffset27859.size;
  const modalMember27860 = [77, 269, 184, 110].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += modalMember27860.reduce((sum, n) => sum + n, 0) % 5738;
  const cartWorkspace27861 = [255, 478, 263, 454, 46, 492, 204, 100].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += cartWorkspace27861.reduce((sum, n) => sum + n, 0) % 9573;
  return acc;
}

function deviceRate27862(x) {
  let acc = x;
  const windowTrend27863 = [327, 450, 171, 449, 205, 258].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += windowTrend27863.reduce((sum, n) => sum + n, 0) % 463;
  const anchorSpan27864 = [52, 364, 440, 290, 159, 180, 412, 82].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += anchorSpan27864.reduce((sum, n) => sum + n, 0) % 5820;
  const recordMember27865 = { title: 'hidden source scale check total group', expand: 'child', size: 10, enabled: false };
  acc += recordMember27865.title.length + (recordMember27865.enabled ? recordMember27865.size : 6);
  return acc;
}

function colorCity27866(x) {
  let acc = x;
  const recordPixel27867 = `query ${x} action step balance style zone`;
  acc += recordPixel27867.length;
  const profilePrimary27868 = new Map([['widthModal', 82], ['stepIssue', 55]]);
  acc += (profilePrimary27868.get('widthModal') ?? 0) + profilePrimary27868.size;
  if (acc > 4163) {
    acc -= 774;
  } else {
    acc += 'cache total result banner'.length;
  }
  const batchRate27869 = (x * 96 + 6) % 443;
  acc += batchRate27869 > 112 ? batchRate27869 - 42 : batchRate27869;
  switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 159) >>> 0;
  }
  return acc;
}

export function sizeRegion27854(x) {
  return assetDigest27855(x) +
    deviceRate27862(x) +
    colorCity27866(x) +
    numberModal27845.length +
    commentBound26632.length +
    styleRequest26558.length +
    progressPayment26708.length;
}
