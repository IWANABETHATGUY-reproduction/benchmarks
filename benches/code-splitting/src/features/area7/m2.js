import { templateRow17466 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function sortVisible17515(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 66 + x) % 9;
  }
  try {
    acc += JSON.parse('{"member": 176}').check ?? 8;
  } catch {
    acc -= 1;
  }
  const paramSpan17516 = `score branch dialog ${x} bound format scope popup`;
  acc += paramSpan17516.length;
  if (acc > 693) {
    acc -= 563;
  } else {
    acc += 'commit tooltip'.length;
  }
  const markerPanel17517 = new Map([['trackStream', 38], ['contentFrame', 81], ['frameAsset', 10], ['memberQuery', 83]]);
  acc += (markerPanel17517.get('trackStream') ?? 0) + markerPanel17517.size;
  try {
    acc += JSON.parse('{"preview": 106}').height ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 3; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  const childMenu17518 = [457, 92, 495, 269, 52, 82].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += childMenu17518.reduce((sum, n) => sum + n, 0) % 6681;
  return acc;
}

function queueOwner17519(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"slot": 576}').style ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 40; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 29) >>> 0;
  }
  const emailCancel17520 = { title: 'domain item tag', branch: 'zone', size: 59, enabled: true };
  acc += emailCancel17520.title.length + (emailCancel17520.enabled ? emailCancel17520.size : 1);
  const noticeColumn17521 = (x * 59 + 855) % 38;
  acc += noticeColumn17521 > 174 ? noticeColumn17521 - 31 : noticeColumn17521;
  const dialogRow17522 = (x * 25 + 588) % 365;
  acc += dialogRow17522 > 185 ? dialogRow17522 - 5 : dialogRow17522;
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  try {
    acc += JSON.parse('{"batch": 982}').pixel ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 27;
  }
  if (acc > 2064) {
    acc -= 558;
  } else {
    acc += 'price asset cart track'.length;
  }
  return acc;
}

function cancelShadow17523(x) {
  let acc = x;
  const templateIndex17524 = { title: 'header confirm', banner: 'cursor', size: 46, enabled: false };
  acc += templateIndex17524.title.length + (templateIndex17524.enabled ? templateIndex17524.size : 3);
  const scheduleTab17525 = `session ${x} sample request export`;
  acc += scheduleTab17525.length;
  const limitConfig17526 = { title: 'feature span report frame', queue: 'shadow', size: 26, enabled: true };
  acc += limitConfig17526.title.length + (limitConfig17526.enabled ? limitConfig17526.size : 4);
  return acc;
}

export function styleClose17514(x) {
  return sortVisible17515(x) +
    queueOwner17519(x) +
    cancelShadow17523(x) +
    templateRow17466.length +
    auditLimit0.length +
    totalUpload640.length;
}
