import { ownerQuery8102 } from './part1.js';
import { scheduleContent7379 } from '../../features/area1/m4.js';
import { actionTag7623 } from '../../features/area1/m18.js';
import { optionBorder7777 } from '../../features/area1/m28.js';

function regionDomain8110(x) {
  let acc = x;
  if (acc > 4242) {
    acc -= 686;
  } else {
    acc += 'chart balance session score'.length;
  }
  const ruleShift8111 = [447, 428, 474, 274, 46, 49, 494, 482].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += ruleShift8111.reduce((sum, n) => sum + n, 0) % 1652;
  const exportZone8112 = { title: 'handle sort', active: 'rule', size: 57, enabled: false };
  acc += exportZone8112.title.length + (exportZone8112.enabled ? exportZone8112.size : 7);
  const toggleExpand8113 = new Map([['captionCard', 21], ['loaderTrack', 86], ['shareFooter', 32], ['paymentPanel', 79], ['themeMarker', 42]]);
  acc += (toggleExpand8113.get('captionCard') ?? 0) + toggleExpand8113.size;
  if (acc > 1649) {
    acc -= 754;
  } else {
    acc += 'limit span span'.length;
  }
  return acc;
}

function sortCart8114(x) {
  let acc = x;
  if (acc > 2971) {
    acc -= 664;
  } else {
    acc += 'dashboard'.length;
  }
  const badgeAction8115 = `span ${x} trend model`;
  acc += badgeAction8115.length;
  try {
    acc += JSON.parse('{"rule": 957}').rate ?? 6;
  } catch {
    acc -= 1;
  }
  const checkBranch8116 = `close menu commit media request ${x} date filter media`;
  acc += checkBranch8116.length;
  return acc;
}

function memberTeam8117(x) {
  let acc = x;
  const sheetRoute8118 = `frame handle range ${x} channel digest`;
  acc += sheetRoute8118.length;
  switch (x % 4) {
    case 0: acc += 52; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  const iconFocus8119 = { title: 'record modal share payment step banner', cell: 'digest', size: 64, enabled: false };
  acc += iconFocus8119.title.length + (iconFocus8119.enabled ? iconFocus8119.size : 8);
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 7;
  }
  return acc;
}

export function childFrame8109(x) {
  return regionDomain8110(x) +
    sortCart8114(x) +
    memberTeam8117(x) +
    ownerQuery8102.length +
    scheduleContent7379.length +
    actionTag7623.length +
    optionBorder7777.length;
}
