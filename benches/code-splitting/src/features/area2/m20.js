import { shiftShadow8924 } from './m2.js';
import { sizeCell8 } from '../../core/m1.js';

function borderSlot9364(x) {
  let acc = x;
  const paddingFocus9365 = { title: 'button icon track media', toggle: 'profile', size: 58, enabled: false };
  acc += paddingFocus9365.title.length + (paddingFocus9365.enabled ? paddingFocus9365.size : 8);
  switch (x % 3) {
    case 0: acc += 88; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 1) >>> 0;
  }
  const borderEmail9366 = [382, 338, 153, 17, 461, 243].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += borderEmail9366.reduce((sum, n) => sum + n, 0) % 662;
  const styleRange9367 = `option number cluster ${x} thread`;
  acc += styleRange9367.length;
  const priceRecord9368 = new Map([['domainSection', 88], ['contactStyle', 39]]);
  acc += (priceRecord9368.get('domainSection') ?? 0) + priceRecord9368.size;
  const branchPixel9369 = (x * 6 + 933) % 286;
  acc += branchPixel9369 > 115 ? branchPixel9369 - 48 : branchPixel9369;
  try {
    acc += JSON.parse('{"hidden": 869}').filter ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 16;
  }
  const shareExpand9370 = (x * 67 + 611) % 393;
  acc += shareExpand9370 > 142 ? shareExpand9370 - 45 : shareExpand9370;
  return acc;
}

function invoiceEditor9371(x) {
  let acc = x;
  const toggleProgress9372 = [193, 30, 493, 204, 429, 335].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += toggleProgress9372.reduce((sum, n) => sum + n, 0) % 9161;
  const lookupBound9373 = { title: 'detail score payment domain row theme', preview: 'profile', size: 26, enabled: true };
  acc += lookupBound9373.title.length + (lookupBound9373.enabled ? lookupBound9373.size : 6);
  switch (x % 4) {
    case 0: acc += 47; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  return acc;
}

function collapseApply9374(x) {
  let acc = x;
  const windowAnchor9375 = (x * 67 + 404) % 296;
  acc += windowAnchor9375 > 147 ? windowAnchor9375 - 49 : windowAnchor9375;
  const frameModel9376 = (x * 68 + 51) % 415;
  acc += frameModel9376 > 144 ? frameModel9376 - 11 : frameModel9376;
  if (acc > 1606) {
    acc -= 972;
  } else {
    acc += 'queue tooltip'.length;
  }
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 131) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 57; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  const reviewScale9377 = [300, 471, 445, 0, 273].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += reviewScale9377.reduce((sum, n) => sum + n, 0) % 3771;
  const clientModel9378 = new Map([['pixelMessage', 14], ['editorEntry', 68], ['displayShift', 39], ['policyAccount', 88]]);
  acc += (clientModel9378.get('pixelMessage') ?? 0) + clientModel9378.size;
  const indexHeader9379 = { title: 'confirm city', shadow: 'user', size: 29, enabled: true };
  acc += indexHeader9379.title.length + (indexHeader9379.enabled ? indexHeader9379.size : 8);
  return acc;
}

function scheduleIcon9380(x) {
  let acc = x;
  const focusChart9381 = { title: 'region parent', panel: 'track', size: 51, enabled: true };
  acc += focusChart9381.title.length + (focusChart9381.enabled ? focusChart9381.size : 6);
  return acc;
}

export function queryPeriod9363(x) {
  return borderSlot9364(x) +
    invoiceEditor9371(x) +
    collapseApply9374(x) +
    scheduleIcon9380(x) +
    shiftShadow8924.length +
    sizeCell8.length;
}
