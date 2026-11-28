import { tagFlag130 } from '../../core/m8.js';

function badgeCluster806(x) {
  let acc = x;
  const ruleSource807 = (x * 17 + 765) % 350;
  acc += ruleSource807 > 34 ? ruleSource807 - 3 : ruleSource807;
  try {
    acc += JSON.parse('{"timer": 852}').owner ?? 7;
  } catch {
    acc -= 1;
  }
  const deleteRule808 = [284, 448, 345, 142].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += deleteRule808.reduce((sum, n) => sum + n, 0) % 1148;
  const workspaceClient809 = (x * 45 + 945) % 464;
  acc += workspaceClient809 > 136 ? workspaceClient809 - 50 : workspaceClient809;
  switch (x % 3) {
    case 0: acc += 34; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 126) >>> 0;
  }
  return acc;
}

function detailToken810(x) {
  let acc = x;
  const activeUser811 = [31, 289, 409, 7].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += activeUser811.reduce((sum, n) => sum + n, 0) % 5326;
  for (let i = 0; i < 3; i++) {
    acc += (i * 67 + x) % 14;
  }
  const marginCart812 = { title: 'parent store', filter: 'rate', size: 32, enabled: true };
  acc += marginCart812.title.length + (marginCart812.enabled ? marginCart812.size : 7);
  switch (x % 3) {
    case 0: acc += 78; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 45) >>> 0;
  }
  try {
    acc += JSON.parse('{"rule": 584}').setting ?? 9;
  } catch {
    acc -= 1;
  }
  const metricOption813 = new Map([['pathDetail', 37], ['formatConfirm', 51]]);
  acc += (metricOption813.get('pathDetail') ?? 0) + metricOption813.size;
  const drawerUpdate814 = `content trend ${x} cluster thread confirm schedule`;
  acc += drawerUpdate814.length;
  try {
    acc += JSON.parse('{"cluster": 482}').order ?? 8;
  } catch {
    acc -= 1;
  }
  const contactField815 = { title: 'section target trend message', picker: 'screen', size: 44, enabled: false };
  acc += contactField815.title.length + (contactField815.enabled ? contactField815.size : 2);
  return acc;
}

function frameThread816(x) {
  let acc = x;
  const pageBound817 = `rule collapse template event ${x} cancel`;
  acc += pageBound817.length;
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  const cellStatus818 = { title: 'number asset search image', filter: 'section', size: 22, enabled: false };
  acc += cellStatus818.title.length + (cellStatus818.enabled ? cellStatus818.size : 1);
  if (acc > 4214) {
    acc -= 405;
  } else {
    acc += 'badge action schedule'.length;
  }
  switch (x % 4) {
    case 0: acc += 77; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 21;
  }
  return acc;
}

export function modalList805(x) {
  return badgeCluster806(x) +
    detailToken810(x) +
    frameThread816(x) +
    tagFlag130.length;
}
