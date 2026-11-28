import { pick as loPick, chunk as loChunk, groupBy as loGroupBy } from 'lodash-es';

function activePrice506(x) {
  let acc = x;
  const markerList507 = { title: 'group point category', user: 'style', size: 60, enabled: false };
  acc += markerList507.title.length + (markerList507.enabled ? markerList507.size : 4);
  const updateCluster508 = { title: 'period badge', balance: 'category', size: 47, enabled: true };
  acc += updateCluster508.title.length + (updateCluster508.enabled ? updateCluster508.size : 7);
  const versionCaption509 = `param offset table ${x} session parent amount apply ticket`;
  acc += versionCaption509.length;
  const statusImage510 = `device point period project total ${x} team`;
  acc += statusImage510.length;
  return acc;
}

function cancelRate511(x) {
  let acc = x;
  const commentUpdate512 = new Map([['tabIndex', 68], ['routeLimit', 5], ['activeRegion', 41]]);
  acc += (commentUpdate512.get('tabIndex') ?? 0) + commentUpdate512.size;
  const clusterMember513 = (x * 40 + 716) % 146;
  acc += clusterMember513 > 106 ? clusterMember513 - 36 : clusterMember513;
  const eventConfig514 = (x * 69 + 798) % 328;
  acc += eventConfig514 > 190 ? eventConfig514 - 44 : eventConfig514;
  return acc;
}

function stepMargin515(x) {
  let acc = x;
  const confirmFolder516 = (x * 10 + 101) % 272;
  acc += confirmFolder516 > 36 ? confirmFolder516 - 7 : confirmFolder516;
  const iconRegion517 = [135, 225, 40, 413].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += iconRegion517.reduce((sum, n) => sum + n, 0) % 9461;
  const supportStatus518 = (x * 20 + 776) % 469;
  acc += supportStatus518 > 190 ? supportStatus518 - 45 : supportStatus518;
  const settingLink519 = new Map([['entryChannel', 15], ['sampleCount', 44], ['cityOwner', 79], ['quotaPolicy', 57]]);
  acc += (settingLink519.get('entryChannel') ?? 0) + settingLink519.size;
  if (acc > 1830) {
    acc -= 335;
  } else {
    acc += 'upload'.length;
  }
  return acc;
}

export function markerTeam505(x) {
  return activePrice506(x) +
    cancelRate511(x) +
    stepMargin515(x) +
    loPick.length +
    loChunk.length +
    loGroupBy.length;
}
