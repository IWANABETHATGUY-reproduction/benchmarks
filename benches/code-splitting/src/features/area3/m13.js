import { optionEdge69 } from '../../core/m4.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function selectCluster10801(x) {
  let acc = x;
  const emailPreview10802 = [439, 383, 199, 69, 148].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += emailPreview10802.reduce((sum, n) => sum + n, 0) % 4940;
  if (acc > 463) {
    acc -= 168;
  } else {
    acc += 'delta session'.length;
  }
  try {
    acc += JSON.parse('{"apply": 873}').field ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function contactTrack10803(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"account": 675}').span ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 10;
  }
  const memberIndex10804 = [50, 434, 397, 138, 199, 162, 89, 479].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += memberIndex10804.reduce((sum, n) => sum + n, 0) % 9296;
  const channelPoint10805 = new Map([['collapseCategory', 52], ['searchCheck', 10]]);
  acc += (channelPoint10805.get('collapseCategory') ?? 0) + channelPoint10805.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 8;
  }
  return acc;
}

function hoverFolder10806(x) {
  let acc = x;
  const supportHidden10807 = (x * 80 + 875) % 14;
  acc += supportHidden10807 > 146 ? supportHidden10807 - 4 : supportHidden10807;
  const parentSample10808 = `cancel review ${x} calendar index`;
  acc += parentSample10808.length;
  const balanceCalendar10809 = `context ${x} bound store billing`;
  acc += balanceCalendar10809.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 9;
  }
  const mergeView10810 = new Map([['balanceClient', 3], ['regionAudit', 65], ['applyTab', 12], ['mergeDelta', 91]]);
  acc += (mergeView10810.get('balanceClient') ?? 0) + mergeView10810.size;
  try {
    acc += JSON.parse('{"cursor": 719}').locale ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function commitChild10811(x) {
  let acc = x;
  const sectionProject10812 = { title: 'cell source stream theme loader error', client: 'share', size: 38, enabled: true };
  acc += sectionProject10812.title.length + (sectionProject10812.enabled ? sectionProject10812.size : 2);
  const shadowMerge10813 = new Map([['rateInput', 34], ['closeIssue', 66], ['resultPreview', 94], ['settingSupport', 96], ['priceProject', 14]]);
  acc += (shadowMerge10813.get('rateInput') ?? 0) + shadowMerge10813.size;
  if (acc > 4560) {
    acc -= 244;
  } else {
    acc += 'review token email'.length;
  }
  switch (x % 5) {
    case 0: acc += 95; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 224) >>> 0;
  }
  return acc;
}

function layoutMetric10814(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 29; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 195) >>> 0;
  }
  const quotaFilter10815 = { title: 'cluster track focus tooltip height user', report: 'layout', size: 41, enabled: true };
  acc += quotaFilter10815.title.length + (quotaFilter10815.enabled ? quotaFilter10815.size : 6);
  if (acc > 1738) {
    acc -= 496;
  } else {
    acc += 'view trend number'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 22;
  }
  return acc;
}

export function listVisible10800(x) {
  return selectCluster10801(x) +
    contactTrack10803(x) +
    hoverFolder10806(x) +
    commitChild10811(x) +
    layoutMetric10814(x) +
    optionEdge69.length +
    screenAnchor645.length;
}
