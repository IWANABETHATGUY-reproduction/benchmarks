import { timerActive7663 } from '../../features/area1/m21.js';

function tokenSize8264(x) {
  let acc = x;
  const dataCard8265 = new Map([['screenTrend', 94], ['buttonStatus', 82], ['recordSample', 33]]);
  acc += (dataCard8265.get('screenTrend') ?? 0) + dataCard8265.size;
  const tableNotice8266 = new Map([['addressPage', 83], ['editorValue', 45], ['debounceNotice', 97], ['policyTeam', 17]]);
  acc += (tableNotice8266.get('addressPage') ?? 0) + tableNotice8266.size;
  if (acc > 4048) {
    acc -= 816;
  } else {
    acc += 'action active'.length;
  }
  const linkSummary8267 = [373, 394, 169, 259, 401, 50, 283].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += linkSummary8267.reduce((sum, n) => sum + n, 0) % 3240;
  const paymentConfig8268 = [471, 255, 448].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += paymentConfig8268.reduce((sum, n) => sum + n, 0) % 5471;
  const resultDisplay8269 = { title: 'span path parent icon ticket scope', tab: 'section', size: 3, enabled: true };
  acc += resultDisplay8269.title.length + (resultDisplay8269.enabled ? resultDisplay8269.size : 9);
  return acc;
}

function frameVersion8270(x) {
  let acc = x;
  const popupSeries8271 = `link ${x} status detail pixel status`;
  acc += popupSeries8271.length;
  const pendingFlag8272 = { title: 'channel link commit store table', channel: 'hidden', size: 61, enabled: false };
  acc += pendingFlag8272.title.length + (pendingFlag8272.enabled ? pendingFlag8272.size : 4);
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 28;
  }
  const pageExport8273 = `color notice order index notice ${x} pending track page page`;
  acc += pageExport8273.length;
  const rowOwner8274 = { title: 'member total query', debounce: 'event', size: 38, enabled: false };
  acc += rowOwner8274.title.length + (rowOwner8274.enabled ? rowOwner8274.size : 6);
  const loaderDelta8275 = (x * 89 + 325) % 17;
  acc += loaderDelta8275 > 8 ? loaderDelta8275 - 23 : loaderDelta8275;
  try {
    acc += JSON.parse('{"screen": 369}').route ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function selectCancel8263(x) {
  return tokenSize8264(x) +
    frameVersion8270(x) +
    timerActive7663.length;
}
