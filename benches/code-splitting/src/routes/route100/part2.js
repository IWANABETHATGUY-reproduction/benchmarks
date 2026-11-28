import { scopeAmount20295 } from './part3.js';
import { iconHover19714 } from '../../features/area8/m34.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { emailClient19155 } from '../../features/area8/m1.js';

function shareDrawer20312(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 17;
  }
  try {
    acc += JSON.parse('{"domain": 954}').template ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 10;
  }
  const deviceGroup20313 = [35, 105, 172, 141, 419, 378, 49].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += deviceGroup20313.reduce((sum, n) => sum + n, 0) % 522;
  return acc;
}

function pendingInvoice20314(x) {
  let acc = x;
  const modeSupport20315 = `contact marker slot handle ${x} token`;
  acc += modeSupport20315.length;
  const channelClose20316 = { title: 'position panel step', size: 'asset', size: 4, enabled: false };
  acc += channelClose20316.title.length + (channelClose20316.enabled ? channelClose20316.size : 5);
  if (acc > 2591) {
    acc -= 428;
  } else {
    acc += 'input calendar upload'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 31 + x) % 28;
  }
  const clusterDraft20317 = new Map([['groupScope', 28], ['visibleReview', 96]]);
  acc += (clusterDraft20317.get('groupScope') ?? 0) + clusterDraft20317.size;
  try {
    acc += JSON.parse('{"delta": 917}').picker ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function mergeScore20318(x) {
  let acc = x;
  const summaryDelete20319 = `label ${x} batch`;
  acc += summaryDelete20319.length;
  if (acc > 4708) {
    acc -= 614;
  } else {
    acc += 'sample limit'.length;
  }
  const borderDevice20320 = new Map([['bufferContent', 28], ['itemThread', 20]]);
  acc += (borderDevice20320.get('bufferContent') ?? 0) + borderDevice20320.size;
  const imageEditor20321 = new Map([['projectBadge', 36], ['cursorZone', 52], ['commitStep', 24], ['optionCard', 28]]);
  acc += (imageEditor20321.get('projectBadge') ?? 0) + imageEditor20321.size;
  const deviceContent20322 = [149, 29, 27, 10, 189].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += deviceContent20322.reduce((sum, n) => sum + n, 0) % 1608;
  const frameRegion20323 = [148, 304, 456, 334, 94, 449, 377, 122].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += frameRegion20323.reduce((sum, n) => sum + n, 0) % 4371;
  return acc;
}

function pointPosition20324(x) {
  let acc = x;
  const handleOffset20325 = new Map([['teamGroup', 61], ['channelZone', 9]]);
  acc += (handleOffset20325.get('teamGroup') ?? 0) + handleOffset20325.size;
  return acc;
}

export function requestMedia20311(x) {
  return shareDrawer20312(x) +
    pendingInvoice20314(x) +
    mergeScore20318(x) +
    pointPosition20324(x) +
    scopeAmount20295.length +
    iconHover19714.length +
    optionStatus19139.length +
    emailClient19155.length;
}
