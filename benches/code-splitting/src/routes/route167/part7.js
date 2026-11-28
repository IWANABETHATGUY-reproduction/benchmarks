import { boundDocument28260 } from '../../features/area13/m0.js';
import { reportRange28350 } from '../../features/area13/m5.js';
import { cancelAction846 } from '../../common/0/m17.js';

function cacheError29756(x) {
  let acc = x;
  if (acc > 1505) {
    acc -= 828;
  } else {
    acc += 'sample toggle'.length;
  }
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 48) >>> 0;
  }
  const ticketDetail29757 = { title: 'folder header loader order record', cancel: 'context', size: 4, enabled: true };
  acc += ticketDetail29757.title.length + (ticketDetail29757.enabled ? ticketDetail29757.size : 2);
  return acc;
}

function modeFooter29758(x) {
  let acc = x;
  const tabToken29759 = { title: 'thread branch token count total', row: 'schedule', size: 12, enabled: true };
  acc += tabToken29759.title.length + (tabToken29759.enabled ? tabToken29759.size : 7);
  const limitPoint29760 = new Map([['localeImage', 80], ['errorTrend', 94], ['contentShadow', 54]]);
  acc += (limitPoint29760.get('localeImage') ?? 0) + limitPoint29760.size;
  if (acc > 4853) {
    acc -= 295;
  } else {
    acc += 'billing size'.length;
  }
  const cancelEdge29761 = [374, 450, 296, 457, 171, 268, 419].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += cancelEdge29761.reduce((sum, n) => sum + n, 0) % 7520;
  for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 12;
  }
  return acc;
}

export function categorySeries29755(x) {
  return cacheError29756(x) +
    modeFooter29758(x) +
    boundDocument28260.length +
    reportRange28350.length +
    cancelAction846.length;
}
