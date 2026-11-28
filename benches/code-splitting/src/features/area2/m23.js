import { auditLimit0 } from '../../core/m0.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function statusContent9413(x) {
  let acc = x;
  const hoverIcon9414 = new Map([['positionCheck', 55], ['ownerCache', 64], ['viewCancel', 81]]);
  acc += (hoverIcon9414.get('positionCheck') ?? 0) + hoverIcon9414.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 73 + x) % 21;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 21;
  }
  const sortSelect9415 = (x * 33 + 88) % 490;
  acc += sortSelect9415 > 64 ? sortSelect9415 - 35 : sortSelect9415;
  return acc;
}

function visibleComment9416(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"contact": 311}').customer ?? 7;
  } catch {
    acc -= 1;
  }
  const badgeHeader9417 = new Map([['profileSelect', 65], ['workspaceInvoice', 95], ['indexTable', 29], ['dataDrawer', 62]]);
  acc += (badgeHeader9417.get('profileSelect') ?? 0) + badgeHeader9417.size;
  if (acc > 4965) {
    acc -= 551;
  } else {
    acc += 'range menu buffer pending'.length;
  }
  const cityClient9418 = (x * 82 + 40) % 457;
  acc += cityClient9418 > 69 ? cityClient9418 - 40 : cityClient9418;
  return acc;
}

export function cityInvoice9412(x) {
  return statusContent9413(x) +
    visibleComment9416(x) +
    auditLimit0.length +
    screenAnchor645.length;
}
