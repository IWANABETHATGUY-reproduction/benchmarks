import { sizeCell8 } from '../../core/m1.js';

function branchHeader17816(x) {
  let acc = x;
  const labelBatch17817 = new Map([['batchImage', 46], ['configPoint', 19], ['threadScreen', 98], ['expandReview', 86], ['clusterTask', 83]]);
  acc += (labelBatch17817.get('batchImage') ?? 0) + labelBatch17817.size;
  const panelBound17818 = (x * 60 + 66) % 105;
  acc += panelBound17818 > 105 ? panelBound17818 - 30 : panelBound17818;
  switch (x % 5) {
    case 0: acc += 52; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 177) >>> 0;
  }
  if (acc > 782) {
    acc -= 504;
  } else {
    acc += 'context rate scale'.length;
  }
  try {
    acc += JSON.parse('{"field": 454}').header ?? 3;
  } catch {
    acc -= 1;
  }
  const shareEmail17819 = { title: 'offset apply', sheet: 'width', size: 25, enabled: false };
  acc += shareEmail17819.title.length + (shareEmail17819.enabled ? shareEmail17819.size : 2);
  return acc;
}

function shadowBranch17820(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"target": 902}').task ?? 7;
  } catch {
    acc -= 1;
  }
  const pickerPicker17821 = new Map([['sectionCheck', 42], ['anchorRoute', 8], ['teamPayment', 12], ['mediaBadge', 98], ['trendStep', 70]]);
  acc += (pickerPicker17821.get('sectionCheck') ?? 0) + pickerPicker17821.size;
  const reportBadge17822 = `query account comment ${x} popup rate`;
  acc += reportBadge17822.length;
  const menuSearch17823 = new Map([['tooltipRange', 81], ['domainContact', 46], ['optionTrack', 82]]);
  acc += (menuSearch17823.get('tooltipRange') ?? 0) + menuSearch17823.size;
  try {
    acc += JSON.parse('{"editor": 547}').collapse ?? 1;
  } catch {
    acc -= 1;
  }
  const previewBilling17824 = [33, 192, 50, 78, 212, 418, 185].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += previewBilling17824.reduce((sum, n) => sum + n, 0) % 3395;
  return acc;
}

function tableScore17825(x) {
  let acc = x;
  const flagMember17826 = [410, 123, 370, 434, 451, 249].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += flagMember17826.reduce((sum, n) => sum + n, 0) % 2541;
  switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 15) >>> 0;
  }
  const blockBatch17827 = [215, 167, 76, 10].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += blockBatch17827.reduce((sum, n) => sum + n, 0) % 4410;
  return acc;
}

function issueCursor17828(x) {
  let acc = x;
  const scaleField17829 = (x * 85 + 923) % 377;
  acc += scaleField17829 > 130 ? scaleField17829 - 24 : scaleField17829;
  return acc;
}

export function listEvent17815(x) {
  return branchHeader17816(x) +
    shadowBranch17820(x) +
    tableScore17825(x) +
    issueCursor17828(x) +
    sizeCell8.length;
}
