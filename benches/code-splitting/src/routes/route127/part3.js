import { expandDetail24230 } from './part4.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { labelSize23123 } from '../../features/area10/m19.js';
import { toggleVisible23033 } from '../../features/area10/m14.js';
import { settingPrimary728 } from '../../common/0/m10.js';
import { priceIndex304 } from '../../core/m18.js';

function themeRequest24238(x) {
  let acc = x;
  const scaleNotice24239 = new Map([['sessionTag', 95], ['requestTab', 80], ['parentWorkspace', 8], ['zoneCart', 85], ['accountCode', 30]]);
  acc += (scaleNotice24239.get('sessionTag') ?? 0) + scaleNotice24239.size;
  const updateFrame24240 = (x * 6 + 936) % 254;
  acc += updateFrame24240 > 134 ? updateFrame24240 - 32 : updateFrame24240;
  const modeSheet24241 = { title: 'focus template score summary pending', item: 'amount', size: 60, enabled: true };
  acc += modeSheet24241.title.length + (modeSheet24241.enabled ? modeSheet24241.size : 5);
  const balanceBorder24242 = new Map([['applyClose', 37], ['cursorModal', 98], ['captionSeries', 81]]);
  acc += (balanceBorder24242.get('applyClose') ?? 0) + balanceBorder24242.size;
  const projectMargin24243 = (x * 84 + 415) % 63;
  acc += projectMargin24243 > 42 ? projectMargin24243 - 29 : projectMargin24243;
  const paramWorkspace24244 = (x * 82 + 939) % 122;
  acc += paramWorkspace24244 > 163 ? paramWorkspace24244 - 27 : paramWorkspace24244;
  try {
    acc += JSON.parse('{"event": 183}').record ?? 2;
  } catch {
    acc -= 1;
  }
  const activeButton24245 = new Map([['itemCaption', 91], ['cellCity', 78], ['blockReview', 20]]);
  acc += (activeButton24245.get('itemCaption') ?? 0) + activeButton24245.size;
  const eventEmail24246 = { title: 'review input', input: 'token', size: 2, enabled: true };
  acc += eventEmail24246.title.length + (eventEmail24246.enabled ? eventEmail24246.size : 1);
  return acc;
}

function mergeUpdate24247(x) {
  let acc = x;
  const reportBorder24248 = new Map([['cellPending', 29], ['iconReview', 80], ['sourceGroup', 2]]);
  acc += (reportBorder24248.get('cellPending') ?? 0) + reportBorder24248.size;
  if (acc > 1986) {
    acc -= 136;
  } else {
    acc += 'draft'.length;
  }
  return acc;
}

export function parentQueue24237(x) {
  return themeRequest24238(x) +
    mergeUpdate24247(x) +
    expandDetail24230.length +
    auditAccount22811.length +
    labelSize23123.length +
    toggleVisible23033.length +
    settingPrimary728.length +
    priceIndex304.length;
}
