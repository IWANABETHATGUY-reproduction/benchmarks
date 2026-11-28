import { invoiceProject14729 } from './part1.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { slotHidden14114 } from '../../features/area5/m6.js';
import { pointOption14126 } from '../../features/area5/m7.js';

function themeSupport14741(x) {
  let acc = x;
  const balanceAmount14742 = new Map([['inputPending', 0], ['uploadMetric', 43], ['calendarButton', 65]]);
  acc += (balanceAmount14742.get('inputPending') ?? 0) + balanceAmount14742.size;
  const eventFilter14743 = [217, 93, 146, 51].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += eventFilter14743.reduce((sum, n) => sum + n, 0) % 286;
  const viewOption14744 = [210, 421, 289, 159, 41].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += viewOption14744.reduce((sum, n) => sum + n, 0) % 7678;
  const sessionAudit14745 = new Map([['contactFolder', 7], ['formatWindow', 15], ['limitSupport', 44], ['pixelFrame', 62]]);
  acc += (sessionAudit14745.get('contactFolder') ?? 0) + sessionAudit14745.size;
  const orderTable14746 = [500, 427, 340].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += orderTable14746.reduce((sum, n) => sum + n, 0) % 5804;
  const parentContext14747 = (x * 21 + 277) % 193;
  acc += parentContext14747 > 185 ? parentContext14747 - 33 : parentContext14747;
  const frameUpdate14748 = { title: 'template city delete file', event: 'cache', size: 13, enabled: false };
  acc += frameUpdate14748.title.length + (frameUpdate14748.enabled ? frameUpdate14748.size : 4);
  if (acc > 3072) {
    acc -= 90;
  } else {
    acc += 'index policy customer'.length;
  }
  const screenThread14749 = new Map([['detailShift', 79], ['timerAudit', 36]]);
  acc += (screenThread14749.get('detailShift') ?? 0) + screenThread14749.size;
  return acc;
}

function channelCategory14750(x) {
  let acc = x;
  const channelReview14751 = { title: 'caption sample color order child check', picker: 'span', size: 11, enabled: false };
  acc += channelReview14751.title.length + (channelReview14751.enabled ? channelReview14751.size : 9);
  switch (x % 5) {
    case 0: acc += 32; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 118) >>> 0;
  }
  const collapseHeader14752 = [400, 79, 422, 9, 381, 382, 411].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += collapseHeader14752.reduce((sum, n) => sum + n, 0) % 1014;
  return acc;
}

export function detailClose14740(x) {
  return themeSupport14741(x) +
    channelCategory14750(x) +
    invoiceProject14729.length +
    domainFilter14037.length +
    toggleStep14000.length +
    slotHidden14114.length +
    pointOption14126.length;
}
