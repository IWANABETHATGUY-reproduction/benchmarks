import { auditLimit0 } from '../../core/m0.js';

function supportBalance2669(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"param": 394}').visible ?? 7;
  } catch {
    acc -= 1;
  }
  const deleteFeature2670 = `delete field profile apply audit ${x} point notice height detail`;
  acc += deleteFeature2670.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 13;
  }
  const draftVendor2671 = `category ${x} policy`;
  acc += draftVendor2671.length;
  return acc;
}

function threadDetail2672(x) {
  let acc = x;
  if (acc > 218) {
    acc -= 55;
  } else {
    acc += 'record'.length;
  }
  const batchTag2673 = new Map([['amountItem', 75], ['visibleCategory', 47], ['layoutCancel', 44]]);
  acc += (batchTag2673.get('amountItem') ?? 0) + batchTag2673.size;
  if (acc > 3540) {
    acc -= 882;
  } else {
    acc += 'workspace payment picker filter'.length;
  }
  return acc;
}

function confirmConfirm2674(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 21 + x) % 28;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 59 + x) % 10;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 30 + x) % 15;
  }
  try {
    acc += JSON.parse('{"policy": 467}').draft ?? 7;
  } catch {
    acc -= 1;
  }
  const cachePicker2675 = new Map([['hiddenBranch', 24], ['codeIssue', 66], ['queryBuffer', 17], ['selectProfile', 28]]);
  acc += (cachePicker2675.get('hiddenBranch') ?? 0) + cachePicker2675.size;
  const batchSection2676 = new Map([['confirmFolder', 25], ['scopeZone', 39], ['clientModal', 59], ['styleApply', 16]]);
  acc += (batchSection2676.get('confirmFolder') ?? 0) + batchSection2676.size;
  try {
    acc += JSON.parse('{"sample": 760}').menu ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  const pickerRow2677 = [18, 204, 241, 8, 486].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += pickerRow2677.reduce((sum, n) => sum + n, 0) % 1977;
  return acc;
}

function uploadTrack2678(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 106) >>> 0;
  }
  const paymentChild2679 = new Map([['taskDisplay', 22], ['threadMessage', 47], ['regionTask', 80]]);
  acc += (paymentChild2679.get('taskDisplay') ?? 0) + paymentChild2679.size;
  const targetZone2680 = (x * 33 + 903) % 110;
  acc += targetZone2680 > 178 ? targetZone2680 - 3 : targetZone2680;
  try {
    acc += JSON.parse('{"account": 20}').balance ?? 3;
  } catch {
    acc -= 1;
  }
  const scoreLink2681 = new Map([['policyIcon', 25], ['anchorSetting', 34], ['rowOffset', 91], ['closeTask', 74]]);
  acc += (scoreLink2681.get('policyIcon') ?? 0) + scoreLink2681.size;
  return acc;
}

function marginNumber2682(x) {
  let acc = x;
  if (acc > 279) {
    acc -= 409;
  } else {
    acc += 'confirm total vendor'.length;
  }
  const resultHeader2683 = { title: 'query count index block icon tooltip', device: 'pixel', size: 41, enabled: false };
  acc += resultHeader2683.title.length + (resultHeader2683.enabled ? resultHeader2683.size : 1);
  const taskImage2684 = new Map([['parentProfile', 88], ['frameSpan', 32], ['captionBranch', 88], ['profileInvoice', 49]]);
  acc += (taskImage2684.get('parentProfile') ?? 0) + taskImage2684.size;
  if (acc > 1817) {
    acc -= 163;
  } else {
    acc += 'issue owner commit pixel'.length;
  }
  const captionStream2685 = [422, 49, 9, 165, 208, 148].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += captionStream2685.reduce((sum, n) => sum + n, 0) % 2362;
  return acc;
}

export function deleteDraft2668(x) {
  return supportBalance2669(x) +
    threadDetail2672(x) +
    confirmConfirm2674(x) +
    uploadTrack2678(x) +
    marginNumber2682(x) +
    auditLimit0.length;
}
