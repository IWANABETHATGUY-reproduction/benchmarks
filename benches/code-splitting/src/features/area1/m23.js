import { differenceInCalendarDays as dfDifferenceInCalendarDays, eachDayOfInterval as dfEachDayOfInterval } from 'date-fns';
import { folderAsset587 } from '../../core/m38.js';
import { tabCategory672 } from '../../common/0/m6.js';

function indexIndex7686(x) {
  let acc = x;
  const mergeNotice7687 = (x * 31 + 763) % 396;
  acc += mergeNotice7687 > 44 ? mergeNotice7687 - 1 : mergeNotice7687;
  if (acc > 846) {
    acc -= 317;
  } else {
    acc += 'period support'.length;
  }
  const countIssue7688 = `queue ${x} margin record active popup`;
  acc += countIssue7688.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 28;
  }
  if (acc > 3045) {
    acc -= 483;
  } else {
    acc += 'message model scale'.length;
  }
  try {
    acc += JSON.parse('{"zone": 345}').mode ?? 7;
  } catch {
    acc -= 1;
  }
  const footerError7689 = [137, 496, 124].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += footerError7689.reduce((sum, n) => sum + n, 0) % 6801;
  const routeLayout7690 = new Map([['contactEmail', 98], ['colorRow', 44]]);
  acc += (routeLayout7690.get('contactEmail') ?? 0) + routeLayout7690.size;
  const accountOffset7691 = { title: 'offset param report parent', input: 'param', size: 14, enabled: false };
  acc += accountOffset7691.title.length + (accountOffset7691.enabled ? accountOffset7691.size : 9);
  return acc;
}

function mediaLayout7692(x) {
  let acc = x;
  const entryBadge7693 = [477, 451, 36, 131].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += entryBadge7693.reduce((sum, n) => sum + n, 0) % 5457;
  if (acc > 3882) {
    acc -= 266;
  } else {
    acc += 'support amount thread path'.length;
  }
  try {
    acc += JSON.parse('{"layout": 519}').token ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function errorPosition7685(x) {
  return indexIndex7686(x) +
    mediaLayout7692(x) +
    dfDifferenceInCalendarDays.length +
    dfEachDayOfInterval.length +
    folderAsset587.length +
    tabCategory672.length;
}
