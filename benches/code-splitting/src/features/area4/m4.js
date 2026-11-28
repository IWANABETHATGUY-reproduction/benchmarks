import { optionEdge69 } from '../../core/m4.js';
import { hoverClient658 } from '../../common/0/m4.js';

class PathBlock12435 {
  constructor(x) {
    this.x = x;
  }
  filterMerge() {
    const x = this.x;
    let acc = x;
    const headerPage12436 = new Map([['pickerNotice', 47], ['boundLink', 70]]);
  acc += (headerPage12436.get('pickerNotice') ?? 0) + headerPage12436.size;
    const popupEdge12437 = { title: 'summary workspace list content', series: 'primary', size: 42, enabled: true };
  acc += popupEdge12437.title.length + (popupEdge12437.enabled ? popupEdge12437.size : 7);
    try {
    acc += JSON.parse('{"modal": 417}').role ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function sessionPath12438(x) {
  let acc = x;
  if (acc > 2422) {
    acc -= 781;
  } else {
    acc += 'workspace record item document'.length;
  }
  const dateAsset12439 = { title: 'city cancel track search', total: 'padding', size: 36, enabled: false };
  acc += dateAsset12439.title.length + (dateAsset12439.enabled ? dateAsset12439.size : 7);
  const dateTitle12440 = (x * 82 + 476) % 481;
  acc += dateTitle12440 > 179 ? dateTitle12440 - 43 : dateTitle12440;
  const memberReport12441 = (x * 55 + 274) % 82;
  acc += memberReport12441 > 20 ? memberReport12441 - 5 : memberReport12441;
  switch (x % 3) {
    case 0: acc += 67; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  try {
    acc += JSON.parse('{"layout": 822}').number ?? 2;
  } catch {
    acc -= 1;
  }
  const dateChild12442 = [27, 338, 242, 214, 61].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += dateChild12442.reduce((sum, n) => sum + n, 0) % 5571;
  return acc;
}

function linkReview12443(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"model": 294}').member ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 159) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 19;
  }
  const metricNotice12444 = (x * 51 + 861) % 328;
  acc += metricNotice12444 > 161 ? metricNotice12444 - 49 : metricNotice12444;
  return acc;
}

function dialogLabel12445(x) {
  let acc = x;
  if (acc > 548) {
    acc -= 923;
  } else {
    acc += 'collapse size template action'.length;
  }
  const chartAnchor12446 = [73, 480, 254, 90, 136, 474].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += chartAnchor12446.reduce((sum, n) => sum + n, 0) % 4205;
  return acc;
}

export function supportCursor12434(x) {
  return new PathBlock12435(x).filterMerge() +
    sessionPath12438(x) +
    linkReview12443(x) +
    dialogLabel12445(x) +
    optionEdge69.length +
    hoverClient658.length;
}
