import { widthCode12329 } from './part2.js';
import { lookupPopup11081 } from '../../features/area3/m28.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { summaryFrame11191 } from '../../features/area3/m37.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { scheduleEditor116 } from '../../core/m6.js';

function queueWorkspace12336(x) {
  let acc = x;
  const billingFlag12337 = [35, 324, 321, 89].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += billingFlag12337.reduce((sum, n) => sum + n, 0) % 8723;
  const uploadCancel12338 = new Map([['priceOption', 24], ['zoneSchedule', 34]]);
  acc += (uploadCancel12338.get('priceOption') ?? 0) + uploadCancel12338.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 29;
  }
  const contextCount12339 = { title: 'range balance display flag', child: 'cart', size: 51, enabled: false };
  acc += contextCount12339.title.length + (contextCount12339.enabled ? contextCount12339.size : 1);
  const deviceTag12340 = `rate account ${x} cache source user`;
  acc += deviceTag12340.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 24;
  }
  return acc;
}

function sizeLocale12341(x) {
  let acc = x;
  const projectDomain12342 = (x * 30 + 589) % 277;
  acc += projectDomain12342 > 111 ? projectDomain12342 - 39 : projectDomain12342;
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 22;
  }
  if (acc > 1739) {
    acc -= 387;
  } else {
    acc += 'column'.length;
  }
  try {
    acc += JSON.parse('{"history": 526}').mode ?? 2;
  } catch {
    acc -= 1;
  }
  const supportAmount12343 = (x * 83 + 863) % 258;
  acc += supportAmount12343 > 135 ? supportAmount12343 - 4 : supportAmount12343;
  return acc;
}

function branchCommit12344(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 227) >>> 0;
  }
  if (acc > 4134) {
    acc -= 554;
  } else {
    acc += 'trend'.length;
  }
  const countParent12345 = (x * 42 + 231) % 154;
  acc += countParent12345 > 89 ? countParent12345 - 35 : countParent12345;
  const cancelPrimary12346 = `city code export offset ${x} visible select page child`;
  acc += cancelPrimary12346.length;
  const historyMode12347 = (x * 50 + 622) % 353;
  acc += historyMode12347 > 190 ? historyMode12347 - 10 : historyMode12347;
  return acc;
}

export function streamPayment12335(x) {
  return queueWorkspace12336(x) +
    sizeLocale12341(x) +
    branchCommit12344(x) +
    widthCode12329.length +
    lookupPopup11081.length +
    sessionVersion10581.length +
    summaryFrame11191.length +
    cartCategory631.length +
    scheduleEditor116.length;
}
