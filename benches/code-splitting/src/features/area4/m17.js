import { trackSection12420 } from './m3.js';
import { ticketPoint12404 } from './m2.js';
import { layoutMargin119 } from '../../core/m7.js';
import { domainCustomer819 } from '../../common/0/m15.js';

function metricHandle12630(x) {
  let acc = x;
  const assetSeries12631 = new Map([['resultLookup', 95], ['categorySupport', 16], ['rowVisible', 40], ['childMarker', 38]]);
  acc += (assetSeries12631.get('resultLookup') ?? 0) + assetSeries12631.size;
  if (acc > 822) {
    acc -= 463;
  } else {
    acc += 'balance'.length;
  }
  const progressMonth12632 = { title: 'audit shadow hidden progress', display: 'export', size: 42, enabled: false };
  acc += progressMonth12632.title.length + (progressMonth12632.enabled ? progressMonth12632.size : 4);
  switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 44) >>> 0;
  }
  const childSupport12633 = new Map([['parentBatch', 86], ['orderRegion', 26], ['linkBranch', 45], ['rangeEmail', 80], ['heightReview', 38]]);
  acc += (childSupport12633.get('parentBatch') ?? 0) + childSupport12633.size;
  return acc;
}

function modelDelta12634(x) {
  let acc = x;
  const historyRange12635 = new Map([['tokenWindow', 66], ['addressMargin', 56], ['tableFolder', 73]]);
  acc += (historyRange12635.get('tokenWindow') ?? 0) + historyRange12635.size;
  const routeCalendar12636 = `child tooltip thread version parent ${x} width theme view`;
  acc += routeCalendar12636.length;
  const streamFormat12637 = { title: 'cell delta page image value confirm', title: 'city', size: 29, enabled: true };
  acc += streamFormat12637.title.length + (streamFormat12637.enabled ? streamFormat12637.size : 5);
  const groupDisplay12638 = [303, 138, 229, 24, 495, 140].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += groupDisplay12638.reduce((sum, n) => sum + n, 0) % 4180;
  switch (x % 5) {
    case 0: acc += 12; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 105) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 19;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 7;
  }
  return acc;
}

function teamHover12639(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 91; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  const loaderPending12640 = new Map([['documentLabel', 31], ['recordMerge', 10], ['noticePadding', 57], ['labelZone', 97], ['exportSection', 0]]);
  acc += (loaderPending12640.get('documentLabel') ?? 0) + loaderPending12640.size;
  if (acc > 3747) {
    acc -= 387;
  } else {
    acc += 'select step notice'.length;
  }
  const taskTab12641 = `result ${x} support point preview`;
  acc += taskTab12641.length;
  try {
    acc += JSON.parse('{"label": 440}').member ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function titlePixel12642(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 137) >>> 0;
  }
  return acc;
}

export function pricePixel12629(x) {
  return metricHandle12630(x) +
    modelDelta12634(x) +
    teamHover12639(x) +
    titlePixel12642(x) +
    trackSection12420.length +
    ticketPoint12404.length +
    layoutMargin119.length +
    domainCustomer819.length;
}
