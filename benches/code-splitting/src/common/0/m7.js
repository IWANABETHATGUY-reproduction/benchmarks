import { debounce as loDebounce } from 'lodash-es';
import { sizeCell8 } from '../../core/m1.js';
import { screenAnchor645 } from './m2.js';

class LinkModel679 {
  constructor(x) {
    this.x = x;
  }
  timerPending() {
    const x = this.x;
    let acc = x;
    if (acc > 1844) {
    acc -= 244;
  } else {
    acc += 'draft'.length;
  }
    acc += this.menuScope();
    acc += this.marginPadding();
    return acc;
  }
  menuScope() {
    const x = this.x;
    let acc = x;
    const seriesView680 = { title: 'domain loader address schedule', select: 'panel', size: 11, enabled: true };
  acc += seriesView680.title.length + (seriesView680.enabled ? seriesView680.size : 5);
    return acc;
  }
  marginPadding() {
    const x = this.x;
    let acc = x;
    const recordStyle681 = [190, 473, 317, 64].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += recordStyle681.reduce((sum, n) => sum + n, 0) % 7320;
    return acc;
  }
}

function expandToken682(x) {
  let acc = x;
  const tooltipField683 = [125, 206, 112].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += tooltipField683.reduce((sum, n) => sum + n, 0) % 3349;
  try {
    acc += JSON.parse('{"asset": 370}').frame ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"option": 820}').field ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function spanLabel684(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 46 + x) % 23;
  }
  const childBilling685 = [311, 179, 214, 120, 195, 53, 202, 238].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += childBilling685.reduce((sum, n) => sum + n, 0) % 3478;
  try {
    acc += JSON.parse('{"drawer": 207}').index ?? 8;
  } catch {
    acc -= 1;
  }
  const pathScore686 = { title: 'loader calendar sort format code link', height: 'amount', size: 4, enabled: false };
  acc += pathScore686.title.length + (pathScore686.enabled ? pathScore686.size : 1);
  const flagOrder687 = (x * 37 + 996) % 379;
  acc += flagOrder687 > 129 ? flagOrder687 - 1 : flagOrder687;
  const dashboardReview688 = (x * 91 + 533) % 181;
  acc += dashboardReview688 > 186 ? dashboardReview688 - 13 : dashboardReview688;
  return acc;
}

export function scopeReview678(x) {
  return new LinkModel679(x).timerPending() +
    expandToken682(x) +
    spanLabel684(x) +
    loDebounce.length +
    sizeCell8.length +
    screenAnchor645.length;
}
