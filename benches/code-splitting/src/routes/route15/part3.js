import { tabInput8195 } from './part4.js';
import { windowStore7340 } from '../../features/area1/m1.js';
import { flagStep7352 } from '../../features/area1/m2.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { viewOrder7429 } from '../../features/area1/m8.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function sheetDashboard8211(x) {
  let acc = x;
  const lookupHidden8212 = (x * 24 + 705) % 76;
  acc += lookupHidden8212 > 199 ? lookupHidden8212 - 21 : lookupHidden8212;
  const handleIssue8213 = (x * 68 + 984) % 112;
  acc += handleIssue8213 > 118 ? handleIssue8213 - 37 : handleIssue8213;
  if (acc > 4600) {
    acc -= 961;
  } else {
    acc += 'format'.length;
  }
  const selectFormat8214 = `code value header ${x} event list`;
  acc += selectFormat8214.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 20;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 46 + x) % 21;
  }
  const pendingRange8215 = (x * 26 + 184) % 232;
  acc += pendingRange8215 > 94 ? pendingRange8215 - 2 : pendingRange8215;
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 11;
  }
  return acc;
}

function windowAmount8216(x) {
  let acc = x;
  const styleIcon8217 = (x * 20 + 731) % 126;
  acc += styleIcon8217 > 94 ? styleIcon8217 - 22 : styleIcon8217;
  return acc;
}

export function branchBorder8210(x) {
  return sheetDashboard8211(x) +
    windowAmount8216(x) +
    tabInput8195.length +
    windowStore7340.length +
    flagStep7352.length +
    paymentIcon7330.length +
    viewOrder7429.length +
    screenAnchor645.length;
}
