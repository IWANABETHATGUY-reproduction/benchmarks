import { userMedia19782 } from './part4.js';
import { valueCode19200 } from '../../features/area8/m4.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function blockHistory19805(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"rule": 555}').request ?? 1;
  } catch {
    acc -= 1;
  }
  const countBatch19806 = [389, 247, 388, 55, 423].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += countBatch19806.reduce((sum, n) => sum + n, 0) % 6147;
  const totalMenu19807 = (x * 27 + 682) % 475;
  acc += totalMenu19807 > 138 ? totalMenu19807 - 26 : totalMenu19807;
  try {
    acc += JSON.parse('{"popup": 45}').audit ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 21;
  }
  return acc;
}

function scoreFooter19808(x) {
  let acc = x;
  const contactQueue19809 = `loader caption size domain parent ${x} queue`;
  acc += contactQueue19809.length;
  const channelAmount19810 = new Map([['seriesCategory', 83], ['linkPadding', 26], ['queuePopup', 88], ['pendingStatus', 13], ['reviewCancel', 94]]);
  acc += (channelAmount19810.get('seriesCategory') ?? 0) + channelAmount19810.size;
  const rateSize19811 = `link cell panel route ${x} search date month contact rule`;
  acc += rateSize19811.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 24;
  }
  const buttonScreen19812 = `pixel param pixel pending shift ${x} request owner cache batch apply`;
  acc += buttonScreen19812.length;
  const billingAddress19813 = `quota scale period image ${x} field count pixel task range`;
  acc += billingAddress19813.length;
  const documentPosition19814 = new Map([['countSchedule', 79], ['titleIcon', 74], ['accountStyle', 59]]);
  acc += (documentPosition19814.get('countSchedule') ?? 0) + documentPosition19814.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 27;
  }
  if (acc > 2364) {
    acc -= 76;
  } else {
    acc += 'query order'.length;
  }
  return acc;
}

function paramWindow19815(x) {
  let acc = x;
  const hiddenMarker19816 = { title: 'position shadow delete tag', config: 'step', size: 41, enabled: true };
  acc += hiddenMarker19816.title.length + (hiddenMarker19816.enabled ? hiddenMarker19816.size : 6);
  switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 252) >>> 0;
  }
  return acc;
}

export function loaderChannel19804(x) {
  return blockHistory19805(x) +
    scoreFooter19808(x) +
    paramWindow19815(x) +
    userMedia19782.length +
    valueCode19200.length +
    optionStatus19139.length +
    displayThread19180.length +
    emailClient19155.length +
    cartCategory631.length;
}
