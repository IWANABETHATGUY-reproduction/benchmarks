import { focusInvoice13282 } from './part2.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';

function selectQueue13293(x) {
  let acc = x;
  const captionLabel13294 = [56, 472, 180, 389].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += captionLabel13294.reduce((sum, n) => sum + n, 0) % 1559;
  if (acc > 3556) {
    acc -= 204;
  } else {
    acc += 'date cancel'.length;
  }
  const workspaceBalance13295 = { title: 'bound result report number profile', token: 'draft', size: 44, enabled: false };
  acc += workspaceBalance13295.title.length + (workspaceBalance13295.enabled ? workspaceBalance13295.size : 7);
  if (acc > 1827) {
    acc -= 547;
  } else {
    acc += 'source link'.length;
  }
  if (acc > 1560) {
    acc -= 172;
  } else {
    acc += 'billing'.length;
  }
  const emailBalance13296 = new Map([['issueZone', 26], ['handleReview', 17], ['billingFlag', 75]]);
  acc += (emailBalance13296.get('issueZone') ?? 0) + emailBalance13296.size;
  const routeSelect13297 = { title: 'pixel row share rule badge', preview: 'position', size: 7, enabled: true };
  acc += routeSelect13297.title.length + (routeSelect13297.enabled ? routeSelect13297.size : 6);
  const cacheRange13298 = [447, 454, 339, 446, 226, 325, 412, 428].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += cacheRange13298.reduce((sum, n) => sum + n, 0) % 1705;
  switch (x % 5) {
    case 0: acc += 71; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 67) >>> 0;
  }
  return acc;
}

function checkFile13299(x) {
  let acc = x;
  const progressTitle13300 = [195, 112, 424, 435].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += progressTitle13300.reduce((sum, n) => sum + n, 0) % 4360;
  const issueHeader13301 = `review profile draft profile padding ${x} asset editor`;
  acc += issueHeader13301.length;
  const commentFrame13302 = [374, 153, 418].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += commentFrame13302.reduce((sum, n) => sum + n, 0) % 7627;
  return acc;
}

function positionHover13303(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"window": 120}').toggle ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 26 + x) % 27;
  }
  return acc;
}

export function resultPopup13292(x) {
  return selectQueue13293(x) +
    checkFile13299(x) +
    positionHover13303(x) +
    focusInvoice13282.length +
    groupContact12372.length +
    buttonConfig12381.length;
}
