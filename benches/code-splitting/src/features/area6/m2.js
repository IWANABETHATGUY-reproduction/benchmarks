import { pageEmail15718 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';

function routeData15737(x) {
  let acc = x;
  const scheduleTooltip15738 = { title: 'amount task expand entry', position: 'stream', size: 24, enabled: true };
  acc += scheduleTooltip15738.title.length + (scheduleTooltip15738.enabled ? scheduleTooltip15738.size : 3);
  for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 19;
  }
  if (acc > 1009) {
    acc -= 733;
  } else {
    acc += 'stream error flag'.length;
  }
  const pathFrame15739 = (x * 77 + 689) % 349;
  acc += pathFrame15739 > 22 ? pathFrame15739 - 33 : pathFrame15739;
  for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 27;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 13;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 28;
  }
  const trendAction15740 = (x * 51 + 730) % 493;
  acc += trendAction15740 > 102 ? trendAction15740 - 44 : trendAction15740;
  return acc;
}

function imageSort15741(x) {
  let acc = x;
  if (acc > 4895) {
    acc -= 248;
  } else {
    acc += 'vendor branch balance store'.length;
  }
  return acc;
}

export function versionMargin15736(x) {
  return routeData15737(x) +
    imageSort15741(x) +
    pageEmail15718.length +
    auditLimit0.length;
}
