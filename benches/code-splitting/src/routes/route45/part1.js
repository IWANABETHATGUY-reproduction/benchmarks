import { accountSlot12113 } from './part2.js';
import { draftPanel10945 } from '../../features/area3/m22.js';
import { drawerAction10672 } from '../../features/area3/m5.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { dataRegion858 } from '../../common/0/m18.js';

function planReview12121(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 74; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 232) >>> 0;
  }
  const featureError12122 = new Map([['ownerUser', 23], ['assetHeight', 54], ['columnPoint', 74], ['modelMonth', 66], ['styleVisible', 50]]);
  acc += (featureError12122.get('ownerUser') ?? 0) + featureError12122.size;
  if (acc > 4306) {
    acc -= 565;
  } else {
    acc += 'lookup span device'.length;
  }
  switch (x % 5) {
    case 0: acc += 91; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  const positionStream12123 = (x * 40 + 518) % 298;
  acc += positionStream12123 > 114 ? positionStream12123 - 31 : positionStream12123;
  return acc;
}

function ownerStyle12124(x) {
  let acc = x;
  if (acc > 4674) {
    acc -= 347;
  } else {
    acc += 'progress'.length;
  }
  try {
    acc += JSON.parse('{"scale": 306}').margin ?? 8;
  } catch {
    acc -= 1;
  }
  const popupPopup12125 = `session window modal badge ${x} image`;
  acc += popupPopup12125.length;
  try {
    acc += JSON.parse('{"cache": 88}').editor ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function messagePanel12126(x) {
  let acc = x;
  const searchEmail12127 = (x * 40 + 27) % 456;
  acc += searchEmail12127 > 112 ? searchEmail12127 - 14 : searchEmail12127;
  switch (x % 4) {
    case 0: acc += 95; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  try {
    acc += JSON.parse('{"option": 924}').vendor ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 223) {
    acc -= 799;
  } else {
    acc += 'search result region payment'.length;
  }
  try {
    acc += JSON.parse('{"owner": 625}').margin ?? 5;
  } catch {
    acc -= 1;
  }
  const invoiceHeight12128 = [78, 406, 470, 237].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += invoiceHeight12128.reduce((sum, n) => sum + n, 0) % 6444;
  return acc;
}

export function offsetSeries12120(x) {
  return planReview12121(x) +
    ownerStyle12124(x) +
    messagePanel12126(x) +
    accountSlot12113.length +
    draftPanel10945.length +
    drawerAction10672.length +
    confirmBatch10578.length +
    sessionVersion10581.length +
    dataRegion858.length;
}
