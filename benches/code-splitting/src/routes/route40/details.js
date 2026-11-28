import { confirmBatch10578 } from '../../features/area3/m0.js';
import { itemMerge10737 } from '../../features/area3/m8.js';

function inputDelta11694(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 12;
  }
  const widthToggle11695 = { title: 'scale point history tab', report: 'cart', size: 54, enabled: false };
  acc += widthToggle11695.title.length + (widthToggle11695.enabled ? widthToggle11695.size : 4);
  for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 27;
  }
  return acc;
}

function tabRule11696(x) {
  let acc = x;
  if (acc > 4203) {
    acc -= 159;
  } else {
    acc += 'data owner'.length;
  }
  switch (x % 4) {
    case 0: acc += 22; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  const parentCity11697 = (x * 82 + 609) % 103;
  acc += parentCity11697 > 22 ? parentCity11697 - 39 : parentCity11697;
  return acc;
}

function listSample11698(x) {
  let acc = x;
  const cityPicker11699 = { title: 'hover notice zone', session: 'quota', size: 1, enabled: false };
  acc += cityPicker11699.title.length + (cityPicker11699.enabled ? cityPicker11699.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 45 + x) % 19;
  }
  if (acc > 729) {
    acc -= 445;
  } else {
    acc += 'payment queue'.length;
  }
  try {
    acc += JSON.parse('{"cell": 484}').branch ?? 4;
  } catch {
    acc -= 1;
  }
  const sortQuery11700 = { title: 'contact content button pending config', parent: 'vendor', size: 6, enabled: true };
  acc += sortQuery11700.title.length + (sortQuery11700.enabled ? sortQuery11700.size : 8);
  const rolePopup11701 = new Map([['quotaSeries', 29], ['featureIssue', 53], ['paymentCategory', 43]]);
  acc += (rolePopup11701.get('quotaSeries') ?? 0) + rolePopup11701.size;
  if (acc > 1303) {
    acc -= 892;
  } else {
    acc += 'comment primary'.length;
  }
  if (acc > 1782) {
    acc -= 60;
  } else {
    acc += 'block query'.length;
  }
  return acc;
}

function handleProject11702(x) {
  let acc = x;
  const modalBalance11703 = [28, 198, 308, 250, 276, 346, 204].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += modalBalance11703.reduce((sum, n) => sum + n, 0) % 3456;
  const captionBalance11704 = (x * 55 + 41) % 139;
  acc += captionBalance11704 > 42 ? captionBalance11704 - 42 : captionBalance11704;
  const quotaCancel11705 = { title: 'history filter apply child', scope: 'primary', size: 20, enabled: false };
  acc += quotaCancel11705.title.length + (quotaCancel11705.enabled ? quotaCancel11705.size : 3);
  const pageAmount11706 = new Map([['pickerOwner', 50], ['blockDevice', 20], ['footerShadow', 70], ['listSchedule', 2], ['collapseProgress', 49]]);
  acc += (pageAmount11706.get('pickerOwner') ?? 0) + pageAmount11706.size;
  const viewEditor11707 = (x * 18 + 693) % 303;
  acc += viewEditor11707 > 96 ? viewEditor11707 - 47 : viewEditor11707;
  return acc;
}

function rowShare11708(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"account": 820}').pixel ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 1535) {
    acc -= 827;
  } else {
    acc += 'export delta action view'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 13;
  }
  try {
    acc += JSON.parse('{"file": 459}').sheet ?? 8;
  } catch {
    acc -= 1;
  }
  const hoverUser11709 = new Map([['streamMerge', 95], ['heightUpload', 91], ['titleHeader', 38], ['colorSeries', 53], ['pixelRecord', 78]]);
  acc += (hoverUser11709.get('streamMerge') ?? 0) + hoverUser11709.size;
  return acc;
}

export function billingSort11693(x) {
  return inputDelta11694(x) +
    tabRule11696(x) +
    listSample11698(x) +
    handleProject11702(x) +
    rowShare11708(x) +
    confirmBatch10578.length +
    itemMerge10737.length;
}
