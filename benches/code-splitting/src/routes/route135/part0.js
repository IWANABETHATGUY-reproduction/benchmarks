import { dataPlan25596 } from './part1.js';
import { detailCommit24644 } from '../../features/area11/m2.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { noticeScope24651 } from '../../features/area11/m3.js';

function optionProject25605(x) {
  let acc = x;
  if (acc > 934) {
    acc -= 894;
  } else {
    acc += 'client expand tab view'.length;
  }
  const spanDisplay25606 = new Map([['codeEmail', 15], ['titleParam', 26]]);
  acc += (spanDisplay25606.get('codeEmail') ?? 0) + spanDisplay25606.size;
  const styleFormat25607 = `issue preview frame ${x} primary media rule`;
  acc += styleFormat25607.length;
  const reportRate25608 = (x * 68 + 985) % 260;
  acc += reportRate25608 > 129 ? reportRate25608 - 1 : reportRate25608;
  const profileProject25609 = { title: 'city delta policy role request', border: 'ticket', size: 49, enabled: false };
  acc += profileProject25609.title.length + (profileProject25609.enabled ? profileProject25609.size : 3);
  return acc;
}

function scaleResult25610(x) {
  let acc = x;
  const modelDate25611 = `modal column schedule ${x} detail`;
  acc += modelDate25611.length;
  return acc;
}

export function workspaceTeam25604(x) {
  return optionProject25605(x) +
    scaleResult25610(x) +
    dataPlan25596.length +
    detailCommit24644.length +
    taskQuota24627.length +
    noticeScope24651.length;
}
