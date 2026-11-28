import { categoryHeight21263 } from '../../features/area9/m1.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { displayLoader21411 } from '../../features/area9/m11.js';
import { statusLabel21277 } from '../../features/area9/m2.js';
import { orderAsset2734 } from '../../common/2/m148.js';

function cancelIcon21906(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"plan": 454}').sample ?? 9;
  } catch {
    acc -= 1;
  }
  const balanceReview21907 = [491, 13, 418, 349, 422].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += balanceReview21907.reduce((sum, n) => sum + n, 0) % 5946;
  const resultField21908 = `primary frame file date loader ${x} payment user branch notice view`;
  acc += resultField21908.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 13;
  }
  const commitTheme21909 = [150, 196, 77, 365, 154, 240, 193, 263].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += commitTheme21909.reduce((sum, n) => sum + n, 0) % 7483;
  return acc;
}

function planQuota21910(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 13;
  }
  const categoryUpdate21911 = (x * 66 + 553) % 427;
  acc += categoryUpdate21911 > 9 ? categoryUpdate21911 - 42 : categoryUpdate21911;
  const sheetPeriod21912 = [338, 133, 241, 119, 340, 489].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += sheetPeriod21912.reduce((sum, n) => sum + n, 0) % 8659;
  const resultShadow21913 = { title: 'document banner buffer', param: 'feature', size: 48, enabled: true };
  acc += resultShadow21913.title.length + (resultShadow21913.enabled ? resultShadow21913.size : 4);
  const sourceApply21914 = [439, 413, 465, 78, 468].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += sourceApply21914.reduce((sum, n) => sum + n, 0) % 1471;
  try {
    acc += JSON.parse('{"chart": 138}').select ?? 7;
  } catch {
    acc -= 1;
  }
  const tagBorder21915 = { title: 'target pixel folder title toggle', button: 'rate', size: 13, enabled: true };
  acc += tagBorder21915.title.length + (tagBorder21915.enabled ? tagBorder21915.size : 8);
  const blockWidth21916 = [248, 383, 148, 290, 56, 293].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += blockWidth21916.reduce((sum, n) => sum + n, 0) % 3143;
  try {
    acc += JSON.parse('{"period": 155}').height ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function codeUpdate21917(x) {
  let acc = x;
  if (acc > 4551) {
    acc -= 87;
  } else {
    acc += 'version session'.length;
  }
  const popupQueue21918 = `content header collapse progress target ${x} policy device`;
  acc += popupQueue21918.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 5 + x) % 16;
  }
  const featureMarker21919 = (x * 88 + 444) % 403;
  acc += featureMarker21919 > 131 ? featureMarker21919 - 45 : featureMarker21919;
  return acc;
}

function policyInvoice21920(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 18;
  }
  const closeClient21921 = [100, 207, 124].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += closeClient21921.reduce((sum, n) => sum + n, 0) % 8049;
  const uploadRange21922 = { title: 'confirm confirm address', template: 'page', size: 11, enabled: false };
  acc += uploadRange21922.title.length + (uploadRange21922.enabled ? uploadRange21922.size : 4);
  const teamLimit21923 = new Map([['columnFolder', 85], ['styleAccount', 55], ['cardChild', 53], ['marginLayout', 61]]);
  acc += (teamLimit21923.get('columnFolder') ?? 0) + teamLimit21923.size;
  const scaleDetail21924 = (x * 60 + 762) % 167;
  acc += scaleDetail21924 > 179 ? scaleDetail21924 - 20 : scaleDetail21924;
  switch (x % 4) {
    case 0: acc += 91; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 80) >>> 0;
  }
  if (acc > 4783) {
    acc -= 476;
  } else {
    acc += 'channel address'.length;
  }
  try {
    acc += JSON.parse('{"close": 26}').option ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function flagDrawer21925(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 65; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 209) >>> 0;
  }
  if (acc > 4956) {
    acc -= 561;
  } else {
    acc += 'month param range'.length;
  }
  const inputTeam21926 = (x * 24 + 239) % 261;
  acc += inputTeam21926 > 151 ? inputTeam21926 - 20 : inputTeam21926;
  const pickerChart21927 = [390, 220, 410, 201, 264, 479, 80, 102].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += pickerChart21927.reduce((sum, n) => sum + n, 0) % 4469;
  return acc;
}

export function boundCalendar21905(x) {
  return cancelIcon21906(x) +
    planQuota21910(x) +
    codeUpdate21917(x) +
    policyInvoice21920(x) +
    flagDrawer21925(x) +
    categoryHeight21263.length +
    domainBadge21248.length +
    displayLoader21411.length +
    statusLabel21277.length +
    orderAsset2734.length;
}
