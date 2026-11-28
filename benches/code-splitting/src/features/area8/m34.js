import { optionStatus19139 } from './m0.js';
import { countComment139 } from '../../core/m9.js';
import { tabCategory672 } from '../../common/0/m6.js';

function sessionList19715(x) {
  let acc = x;
  const checkHistory19716 = new Map([['iconVendor', 16], ['versionSize', 10], ['stylePanel', 86], ['emailSection', 28]]);
  acc += (checkHistory19716.get('iconVendor') ?? 0) + checkHistory19716.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 11;
  }
  try {
    acc += JSON.parse('{"height": 863}').rate ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 45; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 75) >>> 0;
  }
  const layoutFile19717 = (x * 97 + 505) % 279;
  acc += layoutFile19717 > 138 ? layoutFile19717 - 15 : layoutFile19717;
  const offsetOwner19718 = { title: 'cursor token card branch event layout', sheet: 'queue', size: 41, enabled: false };
  acc += offsetOwner19718.title.length + (offsetOwner19718.enabled ? offsetOwner19718.size : 3);
  return acc;
}

function contentEditor19719(x) {
  let acc = x;
  if (acc > 942) {
    acc -= 718;
  } else {
    acc += 'sort'.length;
  }
  const widthEntry19720 = `page rate balance banner format ${x} route zone`;
  acc += widthEntry19720.length;
  const titleContact19721 = [276, 281, 370, 15, 116, 402, 453].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += titleContact19721.reduce((sum, n) => sum + n, 0) % 3845;
  try {
    acc += JSON.parse('{"request": 503}').commit ?? 3;
  } catch {
    acc -= 1;
  }
  const requestModal19722 = new Map([['noticePanel', 58], ['amountUpdate', 42], ['toggleBranch', 18]]);
  acc += (requestModal19722.get('noticePanel') ?? 0) + requestModal19722.size;
  return acc;
}

function groupVisible19723(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 11;
  }
  try {
    acc += JSON.parse('{"check": 85}').month ?? 9;
  } catch {
    acc -= 1;
  }
  const menuIndex19724 = { title: 'quota entry merge buffer label limit', thread: 'menu', size: 33, enabled: false };
  acc += menuIndex19724.title.length + (menuIndex19724.enabled ? menuIndex19724.size : 8);
  return acc;
}

export function iconHover19714(x) {
  return sessionList19715(x) +
    contentEditor19719(x) +
    groupVisible19723(x) +
    optionStatus19139.length +
    countComment139.length +
    tabCategory672.length;
}
