import { dataOrder20988 } from './part5.js';
import { historyPicker19319 } from '../../features/area8/m12.js';
import { popupCluster19293 } from '../../features/area8/m9.js';
import { cartCategory631 } from '../../common/0/m0.js';

class StoreQuota20993 {
  constructor(x) {
    this.x = x;
  }
  blockShare() {
    const x = this.x;
    let acc = x;
    const chartCheck20994 = { title: 'step batch', thread: 'record', size: 40, enabled: false };
  acc += chartCheck20994.title.length + (chartCheck20994.enabled ? chartCheck20994.size : 2);
    const buttonFlag20995 = [11, 409, 45].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += buttonFlag20995.reduce((sum, n) => sum + n, 0) % 4637;
    acc += this.templateNumber();
    return acc;
  }
  templateNumber() {
    const x = this.x;
    let acc = x;
    const channelParent20996 = `button code chart entry date ${x} flag list config rate total`;
  acc += channelParent20996.length;
    const borderFooter20997 = new Map([['requestRecord', 9], ['captionParam', 95]]);
  acc += (borderFooter20997.get('requestRecord') ?? 0) + borderFooter20997.size;
    return acc;
  }
}

function tokenPosition20998(x) {
  let acc = x;
  if (acc > 1165) {
    acc -= 176;
  } else {
    acc += 'billing view device option'.length;
  }
  const mediaTask20999 = new Map([['fileQuery', 27], ['deviceHover', 44], ['recordProfile', 3]]);
  acc += (mediaTask20999.get('fileQuery') ?? 0) + mediaTask20999.size;
  try {
    acc += JSON.parse('{"owner": 742}').tab ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"event": 496}').point ?? 8;
  } catch {
    acc -= 1;
  }
  const bufferMarker21000 = (x * 64 + 814) % 161;
  acc += bufferMarker21000 > 54 ? bufferMarker21000 - 44 : bufferMarker21000;
  switch (x % 3) {
    case 0: acc += 9; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 140) >>> 0;
  }
  const optionQuery21001 = new Map([['badgeModal', 73], ['parentTitle', 19], ['trackIssue', 42]]);
  acc += (optionQuery21001.get('badgeModal') ?? 0) + optionQuery21001.size;
  try {
    acc += JSON.parse('{"picker": 164}').dashboard ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function timerLink20992(x) {
  return new StoreQuota20993(x).blockShare() +
    tokenPosition20998(x) +
    dataOrder20988.length +
    historyPicker19319.length +
    popupCluster19293.length +
    cartCategory631.length;
}
