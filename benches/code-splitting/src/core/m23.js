import { keyBy as loKeyBy, sortBy as loSortBy, uniqBy as loUniqBy } from 'lodash-es';

function pickerStatus396(x) {
  let acc = x;
  const featureFlag397 = (x * 44 + 868) % 246;
  acc += featureFlag397 > 64 ? featureFlag397 - 10 : featureFlag397;
  const mediaNotice398 = `quota action param ${x} banner button filter modal`;
  acc += mediaNotice398.length;
  const tabPending399 = (x * 68 + 353) % 172;
  acc += tabPending399 > 57 ? tabPending399 - 22 : tabPending399;
  const iconHidden400 = { title: 'upload theme', balance: 'report', size: 40, enabled: false };
  acc += iconHidden400.title.length + (iconHidden400.enabled ? iconHidden400.size : 1);
  const lookupBanner401 = `project index window ${x} content thread select`;
  acc += lookupBanner401.length;
  return acc;
}

function memberRegion402(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 56) >>> 0;
  }
  if (acc > 408) {
    acc -= 689;
  } else {
    acc += 'project item'.length;
  }
  const cursorModel403 = (x * 87 + 269) % 473;
  acc += cursorModel403 > 173 ? cursorModel403 - 14 : cursorModel403;
  if (acc > 664) {
    acc -= 596;
  } else {
    acc += 'label tag project shadow'.length;
  }
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  const streamSetting404 = new Map([['trackMessage', 31], ['edgeScreen', 4], ['modalTheme', 49]]);
  acc += (streamSetting404.get('trackMessage') ?? 0) + streamSetting404.size;
  return acc;
}

export function storeDraft395(x) {
  return pickerStatus396(x) +
    memberRegion402(x) +
    loKeyBy.length +
    loSortBy.length +
    loUniqBy.length;
}
