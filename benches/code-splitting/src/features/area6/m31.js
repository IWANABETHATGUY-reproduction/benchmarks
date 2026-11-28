import { noticeStatus15708 } from './m0.js';
import { buttonAction15843 } from './m12.js';
import { deviceAction238 } from '../../core/m14.js';

function dialogTab16120(x) {
  let acc = x;
  const expandTarget16121 = (x * 43 + 980) % 180;
  acc += expandTarget16121 > 37 ? expandTarget16121 - 12 : expandTarget16121;
  if (acc > 789) {
    acc -= 957;
  } else {
    acc += 'ticket column'.length;
  }
  if (acc > 1210) {
    acc -= 504;
  } else {
    acc += 'policy'.length;
  }
  if (acc > 2974) {
    acc -= 180;
  } else {
    acc += 'channel slot group'.length;
  }
  const parentStream16122 = { title: 'balance branch marker offset color scale', content: 'trend', size: 47, enabled: false };
  acc += parentStream16122.title.length + (parentStream16122.enabled ? parentStream16122.size : 7);
  return acc;
}

function itemChart16123(x) {
  let acc = x;
  const cityPixel16124 = (x * 89 + 522) % 391;
  acc += cityPixel16124 > 80 ? cityPixel16124 - 50 : cityPixel16124;
  const paymentOrder16125 = [461, 289, 412, 5, 350, 187].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += paymentOrder16125.reduce((sum, n) => sum + n, 0) % 6583;
  if (acc > 201) {
    acc -= 569;
  } else {
    acc += 'color'.length;
  }
  const orderCheck16126 = { title: 'marker project setting tooltip toggle entry', config: 'history', size: 58, enabled: true };
  acc += orderCheck16126.title.length + (orderCheck16126.enabled ? orderCheck16126.size : 1);
  return acc;
}

function hiddenPayment16127(x) {
  let acc = x;
  const totalRecord16128 = (x * 53 + 350) % 253;
  acc += totalRecord16128 > 52 ? totalRecord16128 - 6 : totalRecord16128;
  const formatBanner16129 = (x * 45 + 387) % 305;
  acc += formatBanner16129 > 6 ? formatBanner16129 - 40 : formatBanner16129;
  try {
    acc += JSON.parse('{"hidden": 961}').scale ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  try {
    acc += JSON.parse('{"team": 504}').input ?? 3;
  } catch {
    acc -= 1;
  }
  const pathStep16130 = { title: 'collapse commit', update: 'active', size: 60, enabled: false };
  acc += pathStep16130.title.length + (pathStep16130.enabled ? pathStep16130.size : 3);
  return acc;
}

export function reviewFlag16119(x) {
  return dialogTab16120(x) +
    itemChart16123(x) +
    hiddenPayment16127(x) +
    noticeStatus15708.length +
    buttonAction15843.length +
    deviceAction238.length;
}
