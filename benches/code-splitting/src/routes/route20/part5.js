import { parentTrack8580 } from './part6.js';
import { hoverDebounce7636 } from '../../features/area1/m20.js';
import { windowStore7340 } from '../../features/area1/m1.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';

function scaleTrend8589(x) {
  let acc = x;
  const policyPicker8590 = { title: 'group email target', card: 'cell', size: 30, enabled: true };
  acc += policyPicker8590.title.length + (policyPicker8590.enabled ? policyPicker8590.size : 6);
  if (acc > 308) {
    acc -= 694;
  } else {
    acc += 'delete'.length;
  }
  const cityProgress8591 = { title: 'picker message size', style: 'path', size: 64, enabled: false };
  acc += cityProgress8591.title.length + (cityProgress8591.enabled ? cityProgress8591.size : 8);
  const calendarBadge8592 = (x * 81 + 135) % 112;
  acc += calendarBadge8592 > 23 ? calendarBadge8592 - 30 : calendarBadge8592;
  const primaryProfile8593 = [111, 171, 46, 264].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += primaryProfile8593.reduce((sum, n) => sum + n, 0) % 7968;
  switch (x % 3) {
    case 0: acc += 77; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 15) >>> 0;
  }
  const previewAction8594 = new Map([['commentShadow', 84], ['routeDrawer', 15], ['listReport', 97]]);
  acc += (previewAction8594.get('commentShadow') ?? 0) + previewAction8594.size;
  return acc;
}

function statusPrice8595(x) {
  let acc = x;
  const childBound8596 = new Map([['draftDetail', 55], ['inputEditor', 13], ['inputCache', 57], ['channelRegion', 90], ['parentBorder', 32]]);
  acc += (childBound8596.get('draftDetail') ?? 0) + childBound8596.size;
  if (acc > 3344) {
    acc -= 227;
  } else {
    acc += 'picker timer layout loader'.length;
  }
  const shadowCursor8597 = { title: 'close visible target page role', score: 'pending', size: 41, enabled: false };
  acc += shadowCursor8597.title.length + (shadowCursor8597.enabled ? shadowCursor8597.size : 2);
  return acc;
}

function shadowTheme8598(x) {
  let acc = x;
  const numberFlag8599 = [62, 439, 457].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += numberFlag8599.reduce((sum, n) => sum + n, 0) % 2195;
  const formatMessage8600 = { title: 'issue child status number', route: 'badge', size: 18, enabled: false };
  acc += formatMessage8600.title.length + (formatMessage8600.enabled ? formatMessage8600.size : 8);
  const queryGroup8601 = `result label ${x} count row`;
  acc += queryGroup8601.length;
  return acc;
}

function sourceEditor8602(x) {
  let acc = x;
  const toggleRange8603 = `section workspace error ${x} edge field`;
  acc += toggleRange8603.length;
  return acc;
}

export function stepBlock8588(x) {
  return scaleTrend8589(x) +
    statusPrice8595(x) +
    shadowTheme8598(x) +
    sourceEditor8602(x) +
    parentTrack8580.length +
    hoverDebounce7636.length +
    windowStore7340.length +
    paymentIcon7330.length;
}
