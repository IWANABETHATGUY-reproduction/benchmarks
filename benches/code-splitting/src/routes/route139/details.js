import { localeEvent24683 } from '../../features/area11/m5.js';
import { taskQuota24627 } from '../../features/area11/m0.js';

function sessionItem25992(x) {
  let acc = x;
  const zoneTotal25993 = new Map([['stylePixel', 58], ['deviceContext', 18], ['queueBilling', 95], ['digestPrice', 71]]);
  acc += (zoneTotal25993.get('stylePixel') ?? 0) + zoneTotal25993.size;
  const sampleRequest25994 = [311, 188, 214, 289, 260, 174].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += sampleRequest25994.reduce((sum, n) => sum + n, 0) % 9059;
  const targetBanner25995 = (x * 91 + 233) % 207;
  acc += targetBanner25995 > 197 ? targetBanner25995 - 42 : targetBanner25995;
  const dataComment25996 = { title: 'export preview', search: 'review', size: 26, enabled: false };
  acc += dataComment25996.title.length + (dataComment25996.enabled ? dataComment25996.size : 8);
  const focusHandle25997 = `check cluster status tooltip flag ${x} support`;
  acc += focusHandle25997.length;
  return acc;
}

function cellTeam25998(x) {
  let acc = x;
  const userSupport25999 = new Map([['addressPolicy', 75], ['folderOwner', 4]]);
  acc += (userSupport25999.get('addressPolicy') ?? 0) + userSupport25999.size;
  const marginPlan26000 = `context dashboard display calendar ${x} delete metric upload cancel`;
  acc += marginPlan26000.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 30 + x) % 11;
  }
  const configView26001 = [297, 438, 388].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += configView26001.reduce((sum, n) => sum + n, 0) % 6082;
  switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 254) >>> 0;
  }
  const marginPixel26002 = { title: 'summary primary report', period: 'thread', size: 40, enabled: false };
  acc += marginPixel26002.title.length + (marginPixel26002.enabled ? marginPixel26002.size : 4);
  return acc;
}

function optionEdge26003(x) {
  let acc = x;
  if (acc > 1557) {
    acc -= 101;
  } else {
    acc += 'number schedule asset'.length;
  }
  if (acc > 4143) {
    acc -= 851;
  } else {
    acc += 'stream style comment'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 24;
  }
  return acc;
}

function buttonChannel26004(x) {
  let acc = x;
  if (acc > 1424) {
    acc -= 800;
  } else {
    acc += 'toggle param popup'.length;
  }
  const amountEdge26005 = new Map([['statusInvoice', 6], ['closeFolder', 29], ['orderQueue', 68], ['focusHidden', 78]]);
  acc += (amountEdge26005.get('statusInvoice') ?? 0) + amountEdge26005.size;
  const vendorTooltip26006 = new Map([['labelVersion', 92], ['hiddenColumn', 2], ['timerDetail', 18], ['dashboardUpload', 6], ['actionPolicy', 92]]);
  acc += (vendorTooltip26006.get('labelVersion') ?? 0) + vendorTooltip26006.size;
  return acc;
}

export function totalLocale25991(x) {
  return sessionItem25992(x) +
    cellTeam25998(x) +
    optionEdge26003(x) +
    buttonChannel26004(x) +
    localeEvent24683.length +
    taskQuota24627.length;
}
