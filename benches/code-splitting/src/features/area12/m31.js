import { optionEdge69 } from '../../core/m4.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function markerSearch26934(x) {
  let acc = x;
  const ticketHeader26935 = { title: 'commit thread', error: 'review', size: 9, enabled: true };
  acc += ticketHeader26935.title.length + (ticketHeader26935.enabled ? ticketHeader26935.size : 7);
  switch (x % 4) {
    case 0: acc += 39; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 99) >>> 0;
  }
  const drawerHover26936 = { title: 'member drawer confirm', shift: 'notice', size: 42, enabled: true };
  acc += drawerHover26936.title.length + (drawerHover26936.enabled ? drawerHover26936.size : 7);
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 27;
  }
  const exportQuery26937 = { title: 'buffer message', title: 'sort', size: 6, enabled: true };
  acc += exportQuery26937.title.length + (exportQuery26937.enabled ? exportQuery26937.size : 5);
  return acc;
}

function colorUpdate26938(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 37; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 28) >>> 0;
  }
  const exportPixel26939 = `frame preview field ${x} detail`;
  acc += exportPixel26939.length;
  if (acc > 1391) {
    acc -= 708;
  } else {
    acc += 'size parent user'.length;
  }
  switch (x % 5) {
    case 0: acc += 64; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  return acc;
}

function quotaCheck26940(x) {
  let acc = x;
  const timerReview26941 = new Map([['messageCell', 9], ['uploadFlag', 45], ['reviewNumber', 22], ['taskCount', 9], ['labelBalance', 96]]);
  acc += (timerReview26941.get('messageCell') ?? 0) + timerReview26941.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 75 + x) % 25;
  }
  const resultList26942 = [337, 127, 318, 215, 496, 418, 336].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += resultList26942.reduce((sum, n) => sum + n, 0) % 9530;
  const cellProject26943 = { title: 'preview theme upload', delta: 'email', size: 5, enabled: true };
  acc += cellProject26943.title.length + (cellProject26943.enabled ? cellProject26943.size : 2);
  return acc;
}

export function spanDraft26933(x) {
  return markerSearch26934(x) +
    colorUpdate26938(x) +
    quotaCheck26940(x) +
    optionEdge69.length +
    screenAnchor645.length;
}
