import { pathPayment13277 } from './part3.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { entryClose12612 } from '../../features/area4/m15.js';
import { totalUpload640 } from '../../common/0/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function mediaChannel13283(x) {
  let acc = x;
  const resultPoint13284 = new Map([['dialogContact', 84], ['linkShadow', 23], ['ticketDialog', 79], ['storeFocus', 23]]);
  acc += (resultPoint13284.get('dialogContact') ?? 0) + resultPoint13284.size;
  const marginWidth13285 = new Map([['taskCell', 70], ['queuePrice', 66]]);
  acc += (marginWidth13285.get('taskCell') ?? 0) + marginWidth13285.size;
  const targetInput13286 = new Map([['profileWidth', 15], ['contextScreen', 2], ['orderPoint', 36], ['configProfile', 99], ['streamPayment', 59]]);
  acc += (targetInput13286.get('profileWidth') ?? 0) + targetInput13286.size;
  const cellSelect13287 = { title: 'customer icon billing toggle merge', progress: 'support', size: 5, enabled: true };
  acc += cellSelect13287.title.length + (cellSelect13287.enabled ? cellSelect13287.size : 9);
  const deltaCheck13288 = [64, 81, 254, 264].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += deltaCheck13288.reduce((sum, n) => sum + n, 0) % 4787;
  const dataPending13289 = (x * 6 + 339) % 122;
  acc += dataPending13289 > 119 ? dataPending13289 - 48 : dataPending13289;
  return acc;
}

function domainView13290(x) {
  let acc = x;
  const linkDelta13291 = (x * 93 + 798) % 461;
  acc += linkDelta13291 > 85 ? linkDelta13291 - 38 : linkDelta13291;
  if (acc > 2357) {
    acc -= 569;
  } else {
    acc += 'source editor commit shift'.length;
  }
  return acc;
}

export function focusInvoice13282(x) {
  return mediaChannel13283(x) +
    domainView13290(x) +
    pathPayment13277.length +
    groupContact12372.length +
    entryClose12612.length +
    totalUpload640.length +
    auditLimit0.length;
}
