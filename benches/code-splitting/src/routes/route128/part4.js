import { categoryClient24347 } from './part5.js';
import { quotaBatch23342 } from '../../features/area10/m33.js';
import { paddingPanel23017 } from '../../features/area10/m13.js';
import { pageUser23132 } from '../../features/area10/m20.js';
import { screenAnchor645 } from '../../common/0/m2.js';
import { tagFlag130 } from '../../core/m8.js';

function reportHistory24355(x) {
  let acc = x;
  const fieldLink24356 = [293, 124, 375, 179, 377, 39, 453, 457].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += fieldLink24356.reduce((sum, n) => sum + n, 0) % 4816;
  try {
    acc += JSON.parse('{"content": 410}').chart ?? 6;
  } catch {
    acc -= 1;
  }
  const flagStream24357 = new Map([['scaleAccount', 90], ['settingTitle', 6], ['displayMessage', 18], ['auditMessage', 92], ['commentError', 43]]);
  acc += (flagStream24357.get('scaleAccount') ?? 0) + flagStream24357.size;
  try {
    acc += JSON.parse('{"block": 831}').month ?? 4;
  } catch {
    acc -= 1;
  }
  const togglePrice24358 = new Map([['chartDomain', 50], ['closeSlot', 65]]);
  acc += (togglePrice24358.get('chartDomain') ?? 0) + togglePrice24358.size;
  return acc;
}

function tooltipApply24359(x) {
  let acc = x;
  const roleCity24360 = { title: 'locale role stream model', asset: 'editor', size: 27, enabled: true };
  acc += roleCity24360.title.length + (roleCity24360.enabled ? roleCity24360.size : 6);
  const tagCollapse24361 = [361, 226, 452, 381].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += tagCollapse24361.reduce((sum, n) => sum + n, 0) % 2942;
  try {
    acc += JSON.parse('{"notice": 705}').entry ?? 9;
  } catch {
    acc -= 1;
  }
  const versionMargin24362 = { title: 'debounce range debounce status pending caption', query: 'model', size: 35, enabled: false };
  acc += versionMargin24362.title.length + (versionMargin24362.enabled ? versionMargin24362.size : 4);
  return acc;
}

export function priceLocale24354(x) {
  return reportHistory24355(x) +
    tooltipApply24359(x) +
    categoryClient24347.length +
    quotaBatch23342.length +
    paddingPanel23017.length +
    pageUser23132.length +
    screenAnchor645.length +
    tagFlag130.length;
}
