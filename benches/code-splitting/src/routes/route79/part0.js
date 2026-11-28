import { tooltipTitle16963 } from './part1.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { balanceFeature15914 } from '../../features/area6/m16.js';
import { cacheBound15772 } from '../../features/area6/m5.js';
import { pageSelect15850 } from '../../features/area6/m13.js';

function offsetHover16997(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"button": 817}').caption ?? 1;
  } catch {
    acc -= 1;
  }
  const projectToggle16998 = [1, 384, 237, 288, 497, 446, 406, 46].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += projectToggle16998.reduce((sum, n) => sum + n, 0) % 4228;
  const planSheet16999 = { title: 'review context plan edge dialog feature', item: 'apply', size: 45, enabled: true };
  acc += planSheet16999.title.length + (planSheet16999.enabled ? planSheet16999.size : 9);
  try {
    acc += JSON.parse('{"cell": 422}').header ?? 3;
  } catch {
    acc -= 1;
  }
  const tableAudit17000 = [158, 177, 388, 431, 430, 480].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += tableAudit17000.reduce((sum, n) => sum + n, 0) % 3301;
  const frameEdge17001 = (x * 71 + 603) % 232;
  acc += frameEdge17001 > 37 ? frameEdge17001 - 28 : frameEdge17001;
  const sortLoader17002 = [164, 178, 54, 371].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += sortLoader17002.reduce((sum, n) => sum + n, 0) % 3074;
  const blockParam17003 = new Map([['scopeDocument', 75], ['historyPrimary', 27], ['cellSetting', 55]]);
  acc += (blockParam17003.get('scopeDocument') ?? 0) + blockParam17003.size;
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 223) >>> 0;
  }
  return acc;
}

function applyError17004(x) {
  let acc = x;
  const headerReview17005 = [24, 233, 473, 183, 61, 174].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += headerReview17005.reduce((sum, n) => sum + n, 0) % 8140;
  const taskHandle17006 = (x * 20 + 115) % 470;
  acc += taskHandle17006 > 40 ? taskHandle17006 - 13 : taskHandle17006;
  const regionShift17007 = `notice index comment ${x} label dashboard`;
  acc += regionShift17007.length;
  if (acc > 913) {
    acc -= 940;
  } else {
    acc += 'focus'.length;
  }
  const pointDelta17008 = new Map([['pathBlock', 27], ['pathEditor', 25], ['draftRole', 80], ['regionUpload', 83]]);
  acc += (pointDelta17008.get('pathBlock') ?? 0) + pointDelta17008.size;
  try {
    acc += JSON.parse('{"header": 205}').loader ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"date": 383}').position ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"popup": 309}').height ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function heightCustomer17009(x) {
  let acc = x;
  const filterRequest17010 = (x * 17 + 924) % 23;
  acc += filterRequest17010 > 94 ? filterRequest17010 - 41 : filterRequest17010;
  const modeStore17011 = [224, 289, 161, 411, 370].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += modeStore17011.reduce((sum, n) => sum + n, 0) % 9080;
  const contextSize17012 = `width team ${x} commit data payment height group`;
  acc += contextSize17012.length;
  const noticeBanner17013 = { title: 'folder limit', apply: 'target', size: 29, enabled: true };
  acc += noticeBanner17013.title.length + (noticeBanner17013.enabled ? noticeBanner17013.size : 4);
  return acc;
}

function fieldFocus17014(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 5 + x) % 13;
  }
  const amountPanel17015 = (x * 45 + 977) % 37;
  acc += amountPanel17015 > 41 ? amountPanel17015 - 14 : amountPanel17015;
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 8;
  }
  return acc;
}

export function sizeStream16996(x) {
  return offsetHover16997(x) +
    applyError17004(x) +
    heightCustomer17009(x) +
    fieldFocus17014(x) +
    tooltipTitle16963.length +
    noticeStatus15708.length +
    balanceFeature15914.length +
    cacheBound15772.length +
    pageSelect15850.length;
}
