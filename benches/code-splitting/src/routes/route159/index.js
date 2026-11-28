import { metricOffset29098 } from './part0.js';
import { badgeSection416 } from '../../core/m26.js';

function tooltipSheet29141(x) {
  let acc = x;
  const teamSort29142 = `metric dialog ${x} screen notice`;
  acc += teamSort29142.length;
  switch (x % 3) {
    case 0: acc += 13; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  try {
    acc += JSON.parse('{"height": 50}').cancel ?? 2;
  } catch {
    acc -= 1;
  }
  const buttonBorder29143 = { title: 'store size', marker: 'chart', size: 31, enabled: true };
  acc += buttonBorder29143.title.length + (buttonBorder29143.enabled ? buttonBorder29143.size : 1);
  const heightLoader29144 = new Map([['ruleBalance', 13], ['userReport', 5], ['contentShadow', 76]]);
  acc += (heightLoader29144.get('ruleBalance') ?? 0) + heightLoader29144.size;
  const expandDocument29145 = { title: 'payment client update banner thread', rule: 'price', size: 6, enabled: true };
  acc += expandDocument29145.title.length + (expandDocument29145.enabled ? expandDocument29145.size : 6);
  if (acc > 2390) {
    acc -= 731;
  } else {
    acc += 'list route'.length;
  }
  const countSupport29146 = { title: 'delete lookup param', score: 'filter', size: 21, enabled: true };
  acc += countSupport29146.title.length + (countSupport29146.enabled ? countSupport29146.size : 4);
  const scheduleDisplay29147 = [371, 391, 332, 187, 147, 222, 105, 206].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += scheduleDisplay29147.reduce((sum, n) => sum + n, 0) % 1353;
  return acc;
}

function confirmConfirm29148(x) {
  let acc = x;
  const anchorTrack29149 = { title: 'digest active', delta: 'size', size: 2, enabled: false };
  acc += anchorTrack29149.title.length + (anchorTrack29149.enabled ? anchorTrack29149.size : 6);
  const sortAsset29150 = `icon entry item point ${x} shift`;
  acc += sortAsset29150.length;
  const widthSetting29151 = { title: 'trend parent asset input period', workspace: 'detail', size: 11, enabled: true };
  acc += widthSetting29151.title.length + (widthSetting29151.enabled ? widthSetting29151.size : 8);
  const labelPopup29152 = `span ${x} error cache link`;
  acc += labelPopup29152.length;
  const historyDomain29153 = `vendor ${x} size`;
  acc += historyDomain29153.length;
  return acc;
}

function positionRule29154(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 57; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 177) >>> 0;
  }
  const applyToken29155 = { title: 'popup border city', period: 'query', size: 7, enabled: false };
  acc += applyToken29155.title.length + (applyToken29155.enabled ? applyToken29155.size : 1);
  return acc;
}

export function rowPrimary29140(x) {
  return tooltipSheet29141(x) +
    confirmConfirm29148(x) +
    positionRule29154(x) +
    metricOffset29098.length +
    badgeSection416.length;
}

export default function render(x) {
  return rowPrimary29140(x);
}
