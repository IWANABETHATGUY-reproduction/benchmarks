import { themeAmount17527 } from './m3.js';
import { collapseProfile17779 } from './m16.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

class ConfirmMarker17798 {
  constructor(x) {
    this.x = x;
  }
  inputCart() {
    const x = this.x;
    let acc = x;
    const viewAsset17799 = [446, 415, 339, 153, 170, 203, 296, 103].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += viewAsset17799.reduce((sum, n) => sum + n, 0) % 2976;
    const searchStep17800 = (x * 62 + 989) % 316;
  acc += searchStep17800 > 140 ? searchStep17800 - 24 : searchStep17800;
    const spanInput17801 = { title: 'user action asset', value: 'record', size: 1, enabled: false };
  acc += spanInput17801.title.length + (spanInput17801.enabled ? spanInput17801.size : 3);
    const expandWindow17802 = (x * 70 + 727) % 99;
  acc += expandWindow17802 > 191 ? expandWindow17802 - 7 : expandWindow17802;
    switch (x % 3) {
    case 0: acc += 69; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 144) >>> 0;
  }
    return acc;
  }
}

function entryRecord17803(x) {
  let acc = x;
  if (acc > 390) {
    acc -= 839;
  } else {
    acc += 'tab drawer cluster city'.length;
  }
  const paymentParam17804 = { title: 'amount comment width', export: 'series', size: 46, enabled: false };
  acc += paymentParam17804.title.length + (paymentParam17804.enabled ? paymentParam17804.size : 5);
  const roleTemplate17805 = [314, 362, 327].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += roleTemplate17805.reduce((sum, n) => sum + n, 0) % 1471;
  switch (x % 4) {
    case 0: acc += 15; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  try {
    acc += JSON.parse('{"thread": 27}').domain ?? 5;
  } catch {
    acc -= 1;
  }
  const codeDashboard17806 = `billing data balance category ${x} event`;
  acc += codeDashboard17806.length;
  const lookupGroup17807 = `token category image model team ${x} context code modal`;
  acc += lookupGroup17807.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 8;
  }
  if (acc > 750) {
    acc -= 426;
  } else {
    acc += 'hidden'.length;
  }
  return acc;
}

function sessionPrice17808(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 63; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 59 + x) % 23;
  }
  const markerCalendar17809 = { title: 'buffer style task sheet', view: 'theme', size: 32, enabled: true };
  acc += markerCalendar17809.title.length + (markerCalendar17809.enabled ? markerCalendar17809.size : 5);
  const loaderPadding17810 = (x * 7 + 422) % 367;
  acc += loaderPadding17810 > 21 ? loaderPadding17810 - 19 : loaderPadding17810;
  try {
    acc += JSON.parse('{"header": 540}').domain ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sampleCell17811(x) {
  let acc = x;
  const balanceStore17812 = { title: 'file chart', data: 'branch', size: 22, enabled: true };
  acc += balanceStore17812.title.length + (balanceStore17812.enabled ? balanceStore17812.size : 7);
  for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 18;
  }
  const featureFile17813 = (x * 64 + 780) % 425;
  acc += featureFile17813 > 43 ? featureFile17813 - 9 : featureFile17813;
  try {
    acc += JSON.parse('{"drawer": 324}').editor ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"mode": 845}').offset ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function queueBorder17814(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 148) >>> 0;
  }
  return acc;
}

export function pathField17797(x) {
  return new ConfirmMarker17798(x).inputCart() +
    entryRecord17803(x) +
    sessionPrice17808(x) +
    sampleCell17811(x) +
    queueBorder17814(x) +
    themeAmount17527.length +
    collapseProfile17779.length +
    auditLimit0.length +
    cartCategory631.length;
}
