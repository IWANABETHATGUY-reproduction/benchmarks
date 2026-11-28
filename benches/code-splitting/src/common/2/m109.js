import { expandFeature24 } from '../../core/m2.js';

function toggleColumn2185(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 25) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 18;
  }
  const applyTemplate2186 = (x * 42 + 124) % 51;
  acc += applyTemplate2186 > 152 ? applyTemplate2186 - 8 : applyTemplate2186;
  const detailDebounce2187 = `hover collapse ${x} share period summary error`;
  acc += detailDebounce2187.length;
  return acc;
}

function ownerPosition2188(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 74; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  const channelLookup2189 = [11, 314, 325, 311, 481, 361, 191].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += channelLookup2189.reduce((sum, n) => sum + n, 0) % 9751;
  const footerDevice2190 = [421, 376, 292, 108].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += footerDevice2190.reduce((sum, n) => sum + n, 0) % 5309;
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 13;
  }
  switch (x % 3) {
    case 0: acc += 16; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  const deviceEmail2191 = new Map([['timerView', 3], ['boundWindow', 26], ['updateCity', 17]]);
  acc += (deviceEmail2191.get('timerView') ?? 0) + deviceEmail2191.size;
  return acc;
}

function tooltipAccount2192(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 4 + x) % 15;
  }
  const paddingReview2193 = (x * 82 + 613) % 448;
  acc += paddingReview2193 > 181 ? paddingReview2193 - 42 : paddingReview2193;
  for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 23;
  }
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  if (acc > 1142) {
    acc -= 589;
  } else {
    acc += 'content handle'.length;
  }
  try {
    acc += JSON.parse('{"category": 399}').select ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  return acc;
}

function dataReport2194(x) {
  let acc = x;
  const widthDashboard2195 = [383, 292, 445, 39, 297, 2].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += widthDashboard2195.reduce((sum, n) => sum + n, 0) % 7311;
  const groupQuota2196 = new Map([['accountEditor', 13], ['requestDebounce', 14], ['eventLimit', 46], ['planResult', 8], ['billingHidden', 12]]);
  acc += (groupQuota2196.get('accountEditor') ?? 0) + groupQuota2196.size;
  const seriesScore2197 = `primary ${x} queue display`;
  acc += seriesScore2197.length;
  const handleContext2198 = { title: 'search focus', account: 'filter', size: 36, enabled: true };
  acc += handleContext2198.title.length + (handleContext2198.enabled ? handleContext2198.size : 3);
  return acc;
}

function uploadFocus2199(x) {
  let acc = x;
  const clusterCluster2200 = { title: 'asset team', apply: 'focus', size: 49, enabled: false };
  acc += clusterCluster2200.title.length + (clusterCluster2200.enabled ? clusterCluster2200.size : 9);
  try {
    acc += JSON.parse('{"price": 444}').batch ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 10;
  }
  const commentScreen2201 = [440, 199, 405, 46, 18, 233].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += commentScreen2201.reduce((sum, n) => sum + n, 0) % 2923;
  switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  const pixelHistory2202 = `size ${x} primary setting table cart zone`;
  acc += pixelHistory2202.length;
  const updatePrice2203 = [431, 299, 477, 74, 104, 69, 143].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += updatePrice2203.reduce((sum, n) => sum + n, 0) % 7335;
  const cacheBuffer2204 = `order ${x} title picker action payment vendor`;
  acc += cacheBuffer2204.length;
  const queueUpdate2205 = [303, 46, 422, 222].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += queueUpdate2205.reduce((sum, n) => sum + n, 0) % 6451;
  return acc;
}

function noticeAmount2206(x) {
  let acc = x;
  if (acc > 101) {
    acc -= 122;
  } else {
    acc += 'timer'.length;
  }
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 137) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 9 + x) % 20;
  }
  return acc;
}

function tableReport2207(x) {
  let acc = x;
  const featurePosition2208 = new Map([['tagAnchor', 62], ['mediaContext', 94], ['searchLocale', 37]]);
  acc += (featurePosition2208.get('tagAnchor') ?? 0) + featurePosition2208.size;
  const searchCell2209 = (x * 19 + 731) % 334;
  acc += searchCell2209 > 147 ? searchCell2209 - 32 : searchCell2209;
  const scoreHandle2210 = [435, 491, 38, 252, 151, 138, 190].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += scoreHandle2210.reduce((sum, n) => sum + n, 0) % 2003;
  const domainParam2211 = (x * 25 + 970) % 277;
  acc += domainParam2211 > 31 ? domainParam2211 - 11 : domainParam2211;
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 66) >>> 0;
  }
  const cursorEmail2212 = new Map([['deleteCancel', 92], ['childQuota', 94]]);
  acc += (cursorEmail2212.get('deleteCancel') ?? 0) + cursorEmail2212.size;
  const collapsePicker2213 = { title: 'detail timer scope role timer', commit: 'folder', size: 47, enabled: false };
  acc += collapsePicker2213.title.length + (collapsePicker2213.enabled ? collapsePicker2213.size : 5);
  const totalCancel2214 = (x * 41 + 948) % 261;
  acc += totalCancel2214 > 109 ? totalCancel2214 - 26 : totalCancel2214;
  const closeLookup2215 = [3, 244, 428, 39, 461].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += closeLookup2215.reduce((sum, n) => sum + n, 0) % 1334;
  return acc;
}

class FormatDraft2216 {
  constructor(x) {
    this.x = x;
  }
  pickerRule() {
    const x = this.x;
    let acc = x;
    const chartTemplate2217 = `focus ${x} setting rule project trend`;
  acc += chartTemplate2217.length;
    acc += this.seriesFrame();
    return acc;
  }
  seriesFrame() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 96; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 38) >>> 0;
  }
    return acc;
  }
}

export function citySort2184(x) {
  return toggleColumn2185(x) +
    ownerPosition2188(x) +
    tooltipAccount2192(x) +
    dataReport2194(x) +
    uploadFocus2199(x) +
    noticeAmount2206(x) +
    tableReport2207(x) +
    new FormatDraft2216(x).pickerRule() +
    expandFeature24.length;
}
