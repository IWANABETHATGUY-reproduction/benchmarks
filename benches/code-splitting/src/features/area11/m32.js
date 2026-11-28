import { auditLimit0 } from '../../core/m0.js';
import { detailCursor762 } from '../../common/0/m12.js';

function ruleHandle25132(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 10;
  }
  const badgeMarker25133 = (x * 78 + 575) % 169;
  acc += badgeMarker25133 > 43 ? badgeMarker25133 - 45 : badgeMarker25133;
  const screenCategory25134 = { title: 'number batch label tab bound', session: 'pending', size: 61, enabled: true };
  acc += screenCategory25134.title.length + (screenCategory25134.enabled ? screenCategory25134.size : 3);
  const recordQuery25135 = `frame focus width ${x} context position banner`;
  acc += recordQuery25135.length;
  const contentChild25136 = [232, 186, 409, 43, 229, 347, 187].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += contentChild25136.reduce((sum, n) => sum + n, 0) % 9973;
  if (acc > 285) {
    acc -= 831;
  } else {
    acc += 'position period image'.length;
  }
  return acc;
}

function fileVendor25137(x) {
  let acc = x;
  const pixelDate25138 = new Map([['hoverField', 16], ['heightOption', 36], ['flagResult', 49]]);
  acc += (pixelDate25138.get('hoverField') ?? 0) + pixelDate25138.size;
  const pointQuery25139 = new Map([['streamStatus', 85], ['displayOption', 15]]);
  acc += (pointQuery25139.get('streamStatus') ?? 0) + pointQuery25139.size;
  if (acc > 1262) {
    acc -= 522;
  } else {
    acc += 'close'.length;
  }
  switch (x % 3) {
    case 0: acc += 45; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 147) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 12;
  }
  const markerComment25140 = { title: 'link caption batch cart branch calendar', address: 'plan', size: 63, enabled: true };
  acc += markerComment25140.title.length + (markerComment25140.enabled ? markerComment25140.size : 9);
  const contactLimit25141 = { title: 'preview record owner review preview', code: 'template', size: 1, enabled: false };
  acc += contactLimit25141.title.length + (contactLimit25141.enabled ? contactLimit25141.size : 4);
  return acc;
}

function progressRegion25142(x) {
  let acc = x;
  const monthStatus25143 = { title: 'project setting view cluster param summary', series: 'row', size: 61, enabled: false };
  acc += monthStatus25143.title.length + (monthStatus25143.enabled ? monthStatus25143.size : 4);
  try {
    acc += JSON.parse('{"team": 526}').active ?? 6;
  } catch {
    acc -= 1;
  }
  const profileCard25144 = `payment margin footer table ticket ${x} customer number active footer button`;
  acc += profileCard25144.length;
  const paramField25145 = (x * 69 + 927) % 51;
  acc += paramField25145 > 97 ? paramField25145 - 28 : paramField25145;
  const citySheet25146 = (x * 32 + 785) % 50;
  acc += citySheet25146 > 105 ? citySheet25146 - 31 : citySheet25146;
  return acc;
}

export function displayConfig25131(x) {
  return ruleHandle25132(x) +
    fileVendor25137(x) +
    progressRegion25142(x) +
    auditLimit0.length +
    detailCursor762.length;
}
