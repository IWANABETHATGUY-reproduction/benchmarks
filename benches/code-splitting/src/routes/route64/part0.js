import { configTheme15041 } from './part1.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { rateCluster14014 } from '../../features/area5/m2.js';
import { branchCell14019 } from '../../features/area5/m3.js';
import { formatStyle930 } from '../../common/0/m23.js';

function tooltipAction15044(x) {
  let acc = x;
  const confirmDelete15045 = new Map([['categoryTeam', 83], ['activePoint', 86]]);
  acc += (confirmDelete15045.get('categoryTeam') ?? 0) + confirmDelete15045.size;
  const menuDialog15046 = `apply buffer shadow ${x} version value slot chart`;
  acc += menuDialog15046.length;
  try {
    acc += JSON.parse('{"sort": 597}').user ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function headerTicket15047(x) {
  let acc = x;
  const planQuery15048 = { title: 'config tooltip setting thread', title: 'branch', size: 19, enabled: false };
  acc += planQuery15048.title.length + (planQuery15048.enabled ? planQuery15048.size : 7);
  const stepParent15049 = (x * 58 + 191) % 39;
  acc += stepParent15049 > 13 ? stepParent15049 - 1 : stepParent15049;
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 22;
  }
  try {
    acc += JSON.parse('{"review": 955}').position ?? 4;
  } catch {
    acc -= 1;
  }
  const historyPolicy15050 = `route month ${x} screen`;
  acc += historyPolicy15050.length;
  const confirmTemplate15051 = [234, 490, 175].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += confirmTemplate15051.reduce((sum, n) => sum + n, 0) % 7711;
  const activeItem15052 = `track display project ${x} plan calendar`;
  acc += activeItem15052.length;
  return acc;
}

export function sortTheme15043(x) {
  return tooltipAction15044(x) +
    headerTicket15047(x) +
    configTheme15041.length +
    domainFilter14037.length +
    toggleStep14000.length +
    rateCluster14014.length +
    branchCell14019.length +
    formatStyle930.length;
}
