import { versionVendor30600 } from './part1.js';
import { anchorZone29912 } from '../../features/area14/m2.js';
import { filterChart29888 } from '../../features/area14/m1.js';
import { tabCategory672 } from '../../common/0/m6.js';

function rateImage30651(x) {
  let acc = x;
  const periodClient30652 = `point media active focus number ${x} value rule`;
  acc += periodClient30652.length;
  const anchorSize30653 = { title: 'workspace editor caption series', display: 'cell', size: 4, enabled: true };
  acc += anchorSize30653.title.length + (anchorSize30653.enabled ? anchorSize30653.size : 4);
  if (acc > 2188) {
    acc -= 120;
  } else {
    acc += 'width link team option'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 14;
  }
  if (acc > 513) {
    acc -= 894;
  } else {
    acc += 'comment'.length;
  }
  return acc;
}

function rowCancel30654(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 2; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  const imagePoint30655 = `padding pending ${x} code task`;
  acc += imagePoint30655.length;
  const issueQuery30656 = (x * 63 + 596) % 346;
  acc += issueQuery30656 > 106 ? issueQuery30656 - 34 : issueQuery30656;
  const userSlot30657 = [408, 188, 64, 151, 305].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += userSlot30657.reduce((sum, n) => sum + n, 0) % 3452;
  const inputView30658 = [60, 435, 479, 307].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += inputView30658.reduce((sum, n) => sum + n, 0) % 4804;
  return acc;
}

function titleRecord30659(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 27;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 52 + x) % 16;
  }
  return acc;
}

export function messagePadding30650(x) {
  return rateImage30651(x) +
    rowCancel30654(x) +
    titleRecord30659(x) +
    versionVendor30600.length +
    anchorZone29912.length +
    filterChart29888.length +
    tabCategory672.length;
}
