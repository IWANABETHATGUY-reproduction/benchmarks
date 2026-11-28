import { domainTrack20369 } from './part4.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { blockIssue19187 } from '../../features/area8/m3.js';
import { shadowAmount1387 } from '../../common/1/m58.js';

function channelCategory20400(x) {
  let acc = x;
  const inputAsset20401 = [139, 349, 226, 154, 237, 133, 460, 472].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += inputAsset20401.reduce((sum, n) => sum + n, 0) % 9767;
  const reportSelect20402 = [301, 328, 434, 197, 267, 113, 312].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += reportSelect20402.reduce((sum, n) => sum + n, 0) % 5351;
  switch (x % 5) {
    case 0: acc += 22; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 118) >>> 0;
  }
  try {
    acc += JSON.parse('{"pending": 267}').order ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"layout": 910}').owner ?? 4;
  } catch {
    acc -= 1;
  }
  const sessionStep20403 = `workspace frame device entry cluster ${x} block zone`;
  acc += sessionStep20403.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 29;
  }
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 209) >>> 0;
  }
  const policyBuffer20404 = [310, 39, 449, 158, 453, 237].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += policyBuffer20404.reduce((sum, n) => sum + n, 0) % 6766;
  return acc;
}

function routeEdge20405(x) {
  let acc = x;
  const dataEditor20406 = (x * 70 + 121) % 489;
  acc += dataEditor20406 > 89 ? dataEditor20406 - 2 : dataEditor20406;
  for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 7;
  }
  const pickerPadding20407 = (x * 64 + 877) % 475;
  acc += pickerPadding20407 > 59 ? pickerPadding20407 - 12 : pickerPadding20407;
  const amountContent20408 = { title: 'expand group index rate preview', version: 'support', size: 29, enabled: false };
  acc += amountContent20408.title.length + (amountContent20408.enabled ? amountContent20408.size : 8);
  const checkBalance20409 = { title: 'row invoice profile', result: 'payment', size: 17, enabled: false };
  acc += checkBalance20409.title.length + (checkBalance20409.enabled ? checkBalance20409.size : 8);
  if (acc > 3007) {
    acc -= 157;
  } else {
    acc += 'batch dialog comment zone'.length;
  }
  if (acc > 618) {
    acc -= 230;
  } else {
    acc += 'icon zone amount footer'.length;
  }
  const themeQuery20410 = [447, 109, 383, 471, 378].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += themeQuery20410.reduce((sum, n) => sum + n, 0) % 9695;
  return acc;
}

function selectTab20411(x) {
  let acc = x;
  const styleMarker20412 = { title: 'format banner policy', shift: 'row', size: 30, enabled: true };
  acc += styleMarker20412.title.length + (styleMarker20412.enabled ? styleMarker20412.size : 2);
  try {
    acc += JSON.parse('{"store": 618}').preview ?? 8;
  } catch {
    acc -= 1;
  }
  const amountClient20413 = (x * 13 + 872) % 392;
  acc += amountClient20413 > 5 ? amountClient20413 - 2 : amountClient20413;
  return acc;
}

export function paymentRow20399(x) {
  return channelCategory20400(x) +
    routeEdge20405(x) +
    selectTab20411(x) +
    domainTrack20369.length +
    optionStatus19139.length +
    blockIssue19187.length +
    shadowAmount1387.length;
}
