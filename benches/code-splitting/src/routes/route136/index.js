import { noticeRole25691 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { confirmSlot53 } from '../../core/m3.js';

function tagExpand25734(x) {
  let acc = x;
  const addressProgress25735 = [98, 365, 266, 159, 137].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += addressProgress25735.reduce((sum, n) => sum + n, 0) % 6549;
  if (acc > 1099) {
    acc -= 716;
  } else {
    acc += 'locale'.length;
  }
  if (acc > 559) {
    acc -= 461;
  } else {
    acc += 'vendor number user size'.length;
  }
  const planStep25736 = [347, 258, 426, 145, 145, 333].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += planStep25736.reduce((sum, n) => sum + n, 0) % 1710;
  const issueDisplay25737 = [137, 431, 166, 132].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += issueDisplay25737.reduce((sum, n) => sum + n, 0) % 8113;
  const shadowQuota25738 = (x * 67 + 195) % 16;
  acc += shadowQuota25738 > 53 ? shadowQuota25738 - 16 : shadowQuota25738;
  const indexSlot25739 = { title: 'request document', order: 'pending', size: 41, enabled: false };
  acc += indexSlot25739.title.length + (indexSlot25739.enabled ? indexSlot25739.size : 3);
  const uploadEntry25740 = [92, 62, 264, 464, 478, 482, 9].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += uploadEntry25740.reduce((sum, n) => sum + n, 0) % 8586;
  return acc;
}

export function captionPath25733(x) {
  return tagExpand25734(x) +
    noticeRole25691.length +
    auditLimit0.length +
    confirmSlot53.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return captionPath25733(x);
}
