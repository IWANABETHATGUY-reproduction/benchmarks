import { dialogTooltip29882 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function captionDomain29889(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"preview": 631}').color ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 11;
  }
  const loaderInput29890 = [35, 345, 404].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += loaderInput29890.reduce((sum, n) => sum + n, 0) % 9758;
  const dialogProgress29891 = { title: 'profile scope layout', template: 'code', size: 24, enabled: true };
  acc += dialogProgress29891.title.length + (dialogProgress29891.enabled ? dialogProgress29891.size : 2);
  const deleteRole29892 = { title: 'index media', profile: 'confirm', size: 54, enabled: true };
  acc += deleteRole29892.title.length + (deleteRole29892.enabled ? deleteRole29892.size : 1);
  const paymentBlock29893 = `banner page ${x} issue sample message quota`;
  acc += paymentBlock29893.length;
  const resultAsset29894 = new Map([['shadowSlot', 62], ['positionPadding', 7], ['planAmount', 74], ['edgeProject', 60]]);
  acc += (resultAsset29894.get('shadowSlot') ?? 0) + resultAsset29894.size;
  try {
    acc += JSON.parse('{"banner": 410}').content ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 19; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 219) >>> 0;
  }
  return acc;
}

function cardMetric29895(x) {
  let acc = x;
  const captionDetail29896 = new Map([['sortScore', 36], ['mergeHeight', 77], ['marginMedia', 34], ['stepCursor', 54]]);
  acc += (captionDetail29896.get('sortScore') ?? 0) + captionDetail29896.size;
  const assetStyle29897 = `entry content ${x} span document track`;
  acc += assetStyle29897.length;
  const cursorMedia29898 = { title: 'target offset task model locale list', ticket: 'flag', size: 23, enabled: true };
  acc += cursorMedia29898.title.length + (cursorMedia29898.enabled ? cursorMedia29898.size : 9);
  const billingThread29899 = new Map([['popupLayout', 25], ['colorBatch', 56], ['lookupPrimary', 41], ['shiftBadge', 99], ['chartTheme', 30]]);
  acc += (billingThread29899.get('popupLayout') ?? 0) + billingThread29899.size;
  const searchZone29900 = `session ${x} order rule model`;
  acc += searchZone29900.length;
  try {
    acc += JSON.parse('{"calendar": 206}').contact ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function cardAction29901(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"banner": 911}').size ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 89; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 98) >>> 0;
  }
  const scheduleHover29902 = new Map([['templatePopup', 23], ['shiftOffset', 38], ['itemPage', 83], ['supportStyle', 47]]);
  acc += (scheduleHover29902.get('templatePopup') ?? 0) + scheduleHover29902.size;
  return acc;
}

function clientSetting29903(x) {
  let acc = x;
  const tableEvent29904 = { title: 'cell shadow tab input', month: 'route', size: 36, enabled: false };
  acc += tableEvent29904.title.length + (tableEvent29904.enabled ? tableEvent29904.size : 2);
  const formatClose29905 = `customer status series card tag ${x} timer modal summary event`;
  acc += formatClose29905.length;
  if (acc > 665) {
    acc -= 81;
  } else {
    acc += 'thread zone'.length;
  }
  return acc;
}

function clientInvoice29906(x) {
  let acc = x;
  const contentOption29907 = { title: 'list payment item price index locale', customer: 'panel', size: 40, enabled: false };
  acc += contentOption29907.title.length + (contentOption29907.enabled ? contentOption29907.size : 3);
  const hoverBilling29908 = `invoice setting ${x} policy`;
  acc += hoverBilling29908.length;
  const selectPixel29909 = `address focus offset category notice ${x} cancel channel cursor city`;
  acc += selectPixel29909.length;
  const billingData29910 = new Map([['configDocument', 73], ['sheetApply', 12], ['panelError', 82]]);
  acc += (billingData29910.get('configDocument') ?? 0) + billingData29910.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 30 + x) % 7;
  }
  const deviceMerge29911 = { title: 'cart scope request channel', style: 'chart', size: 61, enabled: false };
  acc += deviceMerge29911.title.length + (deviceMerge29911.enabled ? deviceMerge29911.size : 8);
  if (acc > 115) {
    acc -= 650;
  } else {
    acc += 'batch model channel'.length;
  }
  return acc;
}

export function filterChart29888(x) {
  return captionDomain29889(x) +
    cardMetric29895(x) +
    cardAction29901(x) +
    clientSetting29903(x) +
    clientInvoice29906(x) +
    dialogTooltip29882.length +
    auditLimit0.length;
}
