import { folderMonth25858 } from './part3.js';
import { folderQuery24808 } from '../../features/area11/m10.js';
import { noticeScope24651 } from '../../features/area11/m3.js';
import { taskQuota24627 } from '../../features/area11/m0.js';

function entryMessage25874(x) {
  let acc = x;
  const seriesIcon25875 = [296, 16, 235, 465].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += seriesIcon25875.reduce((sum, n) => sum + n, 0) % 4149;
  const visibleBanner25876 = (x * 49 + 183) % 172;
  acc += visibleBanner25876 > 95 ? visibleBanner25876 - 50 : visibleBanner25876;
  const columnHover25877 = `chart progress frame sheet point ${x} price ticket`;
  acc += columnHover25877.length;
  const sessionCollapse25878 = [14, 355, 318, 152, 391, 491, 221].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += sessionCollapse25878.reduce((sum, n) => sum + n, 0) % 383;
  for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 10;
  }
  return acc;
}

function codeDialog25879(x) {
  let acc = x;
  const resultCheck25880 = { title: 'icon input', width: 'city', size: 55, enabled: true };
  acc += resultCheck25880.title.length + (resultCheck25880.enabled ? resultCheck25880.size : 7);
  const profileEmail25881 = [96, 235, 73, 490, 429, 23, 106].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += profileEmail25881.reduce((sum, n) => sum + n, 0) % 2942;
  for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 7;
  }
  const commentPending25882 = `active zone branch request route ${x} table section sample team device`;
  acc += commentPending25882.length;
  return acc;
}

function badgePreview25883(x) {
  let acc = x;
  if (acc > 3079) {
    acc -= 509;
  } else {
    acc += 'close channel'.length;
  }
  switch (x % 5) {
    case 0: acc += 75; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 19) >>> 0;
  }
  const resultFolder25884 = new Map([['anchorAddress', 41], ['auditDisplay', 30], ['pageMetric', 49], ['targetTimer', 90], ['headerRecord', 31]]);
  acc += (resultFolder25884.get('anchorAddress') ?? 0) + resultFolder25884.size;
  return acc;
}

export function taskStep25873(x) {
  return entryMessage25874(x) +
    codeDialog25879(x) +
    badgePreview25883(x) +
    folderMonth25858.length +
    folderQuery24808.length +
    noticeScope24651.length +
    taskQuota24627.length;
}
