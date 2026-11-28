import { auditAccount22811 } from './m0.js';
import { ticketSort22913 } from './m6.js';
import { sizeCell8 } from '../../core/m1.js';

function dialogChart23018(x) {
  let acc = x;
  const channelGroup23019 = new Map([['batchTrack', 70], ['toggleClient', 49]]);
  acc += (channelGroup23019.get('batchTrack') ?? 0) + channelGroup23019.size;
  const listHeader23020 = (x * 57 + 45) % 444;
  acc += listHeader23020 > 189 ? listHeader23020 - 37 : listHeader23020;
  const fieldNotice23021 = `cursor column pending width file ${x} tab close`;
  acc += fieldNotice23021.length;
  return acc;
}

function rateFile23022(x) {
  let acc = x;
  const paddingBound23023 = new Map([['footerAsset', 13], ['styleCommit', 64], ['digestCity', 76], ['lookupWindow', 5]]);
  acc += (paddingBound23023.get('footerAsset') ?? 0) + paddingBound23023.size;
  if (acc > 4972) {
    acc -= 968;
  } else {
    acc += 'height padding'.length;
  }
  const roleFormat23024 = [274, 127, 266, 201].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += roleFormat23024.reduce((sum, n) => sum + n, 0) % 6492;
  switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 162) >>> 0;
  }
  try {
    acc += JSON.parse('{"number": 161}').token ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 83) >>> 0;
  }
  return acc;
}

function cardStyle23025(x) {
  let acc = x;
  const summaryMonth23026 = (x * 18 + 312) % 310;
  acc += summaryMonth23026 > 162 ? summaryMonth23026 - 28 : summaryMonth23026;
  const paramNumber23027 = `loader table setting ${x} cart`;
  acc += paramNumber23027.length;
  const accountTab23028 = new Map([['tabHidden', 96], ['exportHeight', 59], ['priceScope', 11]]);
  acc += (accountTab23028.get('tabHidden') ?? 0) + accountTab23028.size;
  const scopeTimer23029 = { title: 'badge style dashboard', edge: 'primary', size: 31, enabled: true };
  acc += scopeTimer23029.title.length + (scopeTimer23029.enabled ? scopeTimer23029.size : 1);
  const billingPixel23030 = (x * 83 + 488) % 64;
  acc += billingPixel23030 > 107 ? billingPixel23030 - 15 : billingPixel23030;
  return acc;
}

function columnContact23031(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"footer": 223}').device ?? 2;
  } catch {
    acc -= 1;
  }
  const countCommit23032 = { title: 'width track modal header period mode', invoice: 'shadow', size: 54, enabled: true };
  acc += countCommit23032.title.length + (countCommit23032.enabled ? countCommit23032.size : 7);
  return acc;
}

export function paddingPanel23017(x) {
  return dialogChart23018(x) +
    rateFile23022(x) +
    cardStyle23025(x) +
    columnContact23031(x) +
    auditAccount22811.length +
    ticketSort22913.length +
    sizeCell8.length;
}
