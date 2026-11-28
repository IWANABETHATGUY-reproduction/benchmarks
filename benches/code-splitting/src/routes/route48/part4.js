import { calendarInvoice12992 } from './part5.js';
import { supportCursor12434 } from '../../features/area4/m4.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { cartShadow12595 } from '../../features/area4/m13.js';
import { ticketPoint12404 } from '../../features/area4/m2.js';
import { optionEdge69 } from '../../core/m4.js';

function titleShadow13028(x) {
  let acc = x;
  if (acc > 3271) {
    acc -= 957;
  } else {
    acc += 'color padding'.length;
  }
  const clientTeam13029 = new Map([['requestAsset', 5], ['modelAmount', 71], ['iconApply', 89]]);
  acc += (clientTeam13029.get('requestAsset') ?? 0) + clientTeam13029.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 18;
  }
  const timerVersion13030 = [285, 307, 18, 484, 322, 157, 375, 249].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += timerVersion13030.reduce((sum, n) => sum + n, 0) % 1880;
  if (acc > 2219) {
    acc -= 787;
  } else {
    acc += 'label span'.length;
  }
  const resultSample13031 = { title: 'address model account comment context', visible: 'request', size: 40, enabled: false };
  acc += resultSample13031.title.length + (resultSample13031.enabled ? resultSample13031.size : 7);
  try {
    acc += JSON.parse('{"source": 824}').period ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function activeGroup13032(x) {
  let acc = x;
  const applyPlan13033 = { title: 'role cart version', hover: 'payment', size: 32, enabled: true };
  acc += applyPlan13033.title.length + (applyPlan13033.enabled ? applyPlan13033.size : 2);
  const paymentMetric13034 = { title: 'owner toggle anchor amount', size: 'session', size: 53, enabled: true };
  acc += paymentMetric13034.title.length + (paymentMetric13034.enabled ? paymentMetric13034.size : 6);
  const numberHeader13035 = (x * 92 + 497) % 160;
  acc += numberHeader13035 > 126 ? numberHeader13035 - 34 : numberHeader13035;
  for (let i = 0; i < 4; i++) {
    acc += (i * 15 + x) % 20;
  }
  if (acc > 3223) {
    acc -= 255;
  } else {
    acc += 'stream date count profile'.length;
  }
  switch (x % 4) {
    case 0: acc += 32; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  const digestPending13036 = `rate card ${x} size tab message display cache`;
  acc += digestPending13036.length;
  try {
    acc += JSON.parse('{"calendar": 551}').shift ?? 3;
  } catch {
    acc -= 1;
  }
  const popupDialog13037 = [438, 224, 125, 384].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += popupDialog13037.reduce((sum, n) => sum + n, 0) % 6428;
  return acc;
}

function domainStatus13038(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 24;
  }
  return acc;
}

export function titleLink13027(x) {
  return titleShadow13028(x) +
    activeGroup13032(x) +
    domainStatus13038(x) +
    calendarInvoice12992.length +
    supportCursor12434.length +
    groupContact12372.length +
    cartShadow12595.length +
    ticketPoint12404.length +
    optionEdge69.length;
}
