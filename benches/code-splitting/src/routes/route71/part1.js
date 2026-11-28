import { formatVersion15655 } from './part2.js';
import { colorEntry14218 } from '../../features/area5/m16.js';
import { rateCluster14014 } from '../../features/area5/m2.js';
import { labelDocument1069 } from '../../common/0/m33.js';

function actionStore15685(x) {
  let acc = x;
  const optionDialog15686 = `account ${x} size`;
  acc += optionDialog15686.length;
  if (acc > 3243) {
    acc -= 861;
  } else {
    acc += 'expand pending route handle'.length;
  }
  const contentStream15687 = [382, 164, 318, 330, 287].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += contentStream15687.reduce((sum, n) => sum + n, 0) % 867;
  if (acc > 756) {
    acc -= 208;
  } else {
    acc += 'route history token child'.length;
  }
  const auditHover15688 = { title: 'progress count', export: 'calendar', size: 40, enabled: false };
  acc += auditHover15688.title.length + (auditHover15688.enabled ? auditHover15688.size : 4);
  const loaderPeriod15689 = (x * 24 + 752) % 449;
  acc += loaderPeriod15689 > 143 ? loaderPeriod15689 - 25 : loaderPeriod15689;
  const workspaceToken15690 = new Map([['debounceApply', 43], ['detailDrawer', 10]]);
  acc += (workspaceToken15690.get('debounceApply') ?? 0) + workspaceToken15690.size;
  return acc;
}

function displayCommit15691(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 30;
  }
  switch (x % 5) {
    case 0: acc += 55; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 44) >>> 0;
  }
  const checkDelete15692 = { title: 'caption drawer document caption request style', cart: 'pixel', size: 42, enabled: true };
  acc += checkDelete15692.title.length + (checkDelete15692.enabled ? checkDelete15692.size : 7);
  return acc;
}

export function noticeDomain15684(x) {
  return actionStore15685(x) +
    displayCommit15691(x) +
    formatVersion15655.length +
    colorEntry14218.length +
    rateCluster14014.length +
    labelDocument1069.length;
}
