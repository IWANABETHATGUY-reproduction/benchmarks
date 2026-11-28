import { tableItem29200 } from './part2.js';
import { iconPosition28372 } from '../../features/area13/m8.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

class TemplateCity29211 {
  constructor(x) {
    this.x = x;
  }
  debounceLoader() {
    const x = this.x;
    let acc = x;
    if (acc > 3297) {
    acc -= 939;
  } else {
    acc += 'width collapse'.length;
  }
    try {
    acc += JSON.parse('{"scale": 883}').index ?? 1;
  } catch {
    acc -= 1;
  }
    const settingValue29212 = (x * 81 + 529) % 227;
  acc += settingValue29212 > 128 ? settingValue29212 - 35 : settingValue29212;
    acc += this.folderRole();
    acc += this.blockFeature();
    return acc;
  }
  folderRole() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 163) >>> 0;
  }
    const sizeCluster29213 = { title: 'popup cursor primary summary', number: 'address', size: 47, enabled: false };
  acc += sizeCluster29213.title.length + (sizeCluster29213.enabled ? sizeCluster29213.size : 5);
    const positionBadge29214 = `target table limit cache cancel ${x} range view tooltip`;
  acc += positionBadge29214.length;
    return acc;
  }
  blockFeature() {
    const x = this.x;
    let acc = x;
    const linkQuota29215 = { title: 'cursor apply', folder: 'order', size: 16, enabled: true };
  acc += linkQuota29215.title.length + (linkQuota29215.enabled ? linkQuota29215.size : 7);
    const shareSummary29216 = [246, 213, 37, 118].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += shareSummary29216.reduce((sum, n) => sum + n, 0) % 5273;
    for (let i = 0; i < 3; i++) {
    acc += (i * 33 + x) % 21;
  }
    return acc;
  }
}

function sortVisible29217(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"cluster": 373}').filter ?? 5;
  } catch {
    acc -= 1;
  }
  const issueMedia29218 = new Map([['dialogProject', 5], ['recordChart', 31], ['periodSelect', 48], ['debounceSession', 15]]);
  acc += (issueMedia29218.get('dialogProject') ?? 0) + issueMedia29218.size;
  const frameReport29219 = { title: 'delete issue dashboard commit delete team', route: 'event', size: 3, enabled: true };
  acc += frameReport29219.title.length + (frameReport29219.enabled ? frameReport29219.size : 7);
  const toggleTheme29220 = (x * 92 + 522) % 486;
  acc += toggleTheme29220 > 108 ? toggleTheme29220 - 31 : toggleTheme29220;
  const digestPage29221 = { title: 'support tab calendar check', role: 'file', size: 27, enabled: false };
  acc += digestPage29221.title.length + (digestPage29221.enabled ? digestPage29221.size : 8);
  return acc;
}

function resultSize29222(x) {
  let acc = x;
  const ruleLink29223 = [427, 386, 14, 185, 150, 161].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += ruleLink29223.reduce((sum, n) => sum + n, 0) % 6153;
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 11;
  }
  if (acc > 3515) {
    acc -= 302;
  } else {
    acc += 'field notice picker branch'.length;
  }
  return acc;
}

function tablePolicy29224(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 24 + x) % 8;
  }
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 83) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 19;
  }
  return acc;
}

export function eventDate29210(x) {
  return new TemplateCity29211(x).debounceLoader() +
    sortVisible29217(x) +
    resultSize29222(x) +
    tablePolicy29224(x) +
    tableItem29200.length +
    iconPosition28372.length +
    boundDocument28260.length +
    cartCategory631.length;
}
