import { format as dfFormat, isAfter as dfIsAfter, endOfMonth as dfEndOfMonth } from 'date-fns';
import { expandFeature24 } from '../../core/m2.js';

class ListDrawer7939 {
  constructor(x) {
    this.x = x;
  }
  headerProject() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"input": 422}').hidden ?? 2;
  } catch {
    acc -= 1;
  }
    if (acc > 2783) {
    acc -= 87;
  } else {
    acc += 'search shift'.length;
  }
    const assetMenu7940 = (x * 93 + 851) % 456;
  acc += assetMenu7940 > 39 ? assetMenu7940 - 20 : assetMenu7940;
    acc += this.documentDisplay();
    acc += this.colorBound();
    return acc;
  }
  documentDisplay() {
    const x = this.x;
    let acc = x;
    const userSchedule7941 = [438, 311, 443, 398, 163, 47, 78, 199].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += userSchedule7941.reduce((sum, n) => sum + n, 0) % 2626;
    const commentEntry7942 = (x * 97 + 227) % 120;
  acc += commentEntry7942 > 39 ? commentEntry7942 - 48 : commentEntry7942;
    try {
    acc += JSON.parse('{"sort": 889}').link ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  colorBound() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"payment": 977}').customer ?? 7;
  } catch {
    acc -= 1;
  }
    const storeFocus7943 = `email ${x} event order dialog`;
  acc += storeFocus7943.length;
    const cardConfirm7944 = new Map([['bannerHover', 62], ['modelOffset', 81], ['orderTotal', 11]]);
  acc += (cardConfirm7944.get('bannerHover') ?? 0) + cardConfirm7944.size;
    return acc;
  }
}

function errorLocale7945(x) {
  let acc = x;
  const scoreTheme7946 = `offset icon series ${x} data label hidden`;
  acc += scoreTheme7946.length;
  const menuProgress7947 = [59, 155, 415, 181, 497, 430, 332].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += menuProgress7947.reduce((sum, n) => sum + n, 0) % 5789;
  const deltaBound7948 = new Map([['mediaRate', 41], ['projectCluster', 79]]);
  acc += (deltaBound7948.get('mediaRate') ?? 0) + deltaBound7948.size;
  try {
    acc += JSON.parse('{"popup": 356}').group ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 19;
  }
  try {
    acc += JSON.parse('{"close": 366}').owner ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function parentDetail7938(x) {
  return new ListDrawer7939(x).headerProject() +
    errorLocale7945(x) +
    dfFormat.length +
    dfIsAfter.length +
    dfEndOfMonth.length +
    expandFeature24.length;
}
