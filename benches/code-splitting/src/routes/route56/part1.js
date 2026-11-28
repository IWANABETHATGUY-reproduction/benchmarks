import { groupContact12372 } from '../../features/area4/m0.js';
import { ticketPoint12404 } from '../../features/area4/m2.js';
import { rateUpload12870 } from '../../features/area4/m34.js';
import { contentCache1560 } from '../../common/1/m71.js';
import { themePayment195 } from '../../core/m13.js';

function cityPrimary13755(x) {
  let acc = x;
  if (acc > 4814) {
    acc -= 504;
  } else {
    acc += 'delete'.length;
  }
  const workspaceBatch13756 = [259, 227, 338, 172, 153, 89, 250, 444].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += workspaceBatch13756.reduce((sum, n) => sum + n, 0) % 4117;
  const expandRate13757 = new Map([['lookupResult', 99], ['anchorSetting', 37], ['childScore', 61], ['memberSelect', 92]]);
  acc += (expandRate13757.get('lookupResult') ?? 0) + expandRate13757.size;
  const toggleMode13758 = `metric ${x} date list message dashboard visible`;
  acc += toggleMode13758.length;
  const dateSelect13759 = [361, 483, 451, 154, 371, 297, 430].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += dateSelect13759.reduce((sum, n) => sum + n, 0) % 6399;
  const sheetPolicy13760 = [175, 55, 44, 284, 171, 428, 483].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += sheetPolicy13760.reduce((sum, n) => sum + n, 0) % 103;
  if (acc > 2356) {
    acc -= 273;
  } else {
    acc += 'review folder edge'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 66 + x) % 19;
  }
  return acc;
}

function childSample13761(x) {
  let acc = x;
  const userBilling13762 = new Map([['trackColor', 59], ['deviceVisible', 58]]);
  acc += (userBilling13762.get('trackColor') ?? 0) + userBilling13762.size;
  const editorSort13763 = [354, 477, 145, 263, 297].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += editorSort13763.reduce((sum, n) => sum + n, 0) % 3162;
  for (let i = 0; i < 4; i++) {
    acc += (i * 14 + x) % 11;
  }
  const editorContext13764 = [106, 290, 160, 486, 78].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += editorContext13764.reduce((sum, n) => sum + n, 0) % 2671;
  if (acc > 3432) {
    acc -= 197;
  } else {
    acc += 'flag sort'.length;
  }
  return acc;
}

function streamSearch13765(x) {
  let acc = x;
  const windowEvent13766 = (x * 16 + 439) % 283;
  acc += windowEvent13766 > 25 ? windowEvent13766 - 4 : windowEvent13766;
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 3; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  const commitBadge13767 = [478, 420, 271, 384].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += commitBadge13767.reduce((sum, n) => sum + n, 0) % 4473;
  const dateRate13768 = new Map([['sizeMonth', 51], ['pageSession', 58], ['screenPosition', 93], ['configHeader', 48]]);
  acc += (dateRate13768.get('sizeMonth') ?? 0) + dateRate13768.size;
  if (acc > 2026) {
    acc -= 390;
  } else {
    acc += 'trend field'.length;
  }
  const panelStatus13769 = { title: 'account balance badge sheet contact zone', branch: 'support', size: 43, enabled: true };
  acc += panelStatus13769.title.length + (panelStatus13769.enabled ? panelStatus13769.size : 3);
  const dateHeight13770 = [181, 329, 41, 96, 453, 161, 92].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += dateHeight13770.reduce((sum, n) => sum + n, 0) % 8301;
  const customerUpdate13771 = new Map([['pickerMenu', 1], ['billingPoint', 75]]);
  acc += (customerUpdate13771.get('pickerMenu') ?? 0) + customerUpdate13771.size;
  return acc;
}

function branchData13772(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 19;
  }
  switch (x % 5) {
    case 0: acc += 86; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 29) >>> 0;
  }
  return acc;
}

export function channelLink13754(x) {
  return cityPrimary13755(x) +
    childSample13761(x) +
    streamSearch13765(x) +
    branchData13772(x) +
    groupContact12372.length +
    ticketPoint12404.length +
    rateUpload12870.length +
    contentCache1560.length +
    themePayment195.length;
}
