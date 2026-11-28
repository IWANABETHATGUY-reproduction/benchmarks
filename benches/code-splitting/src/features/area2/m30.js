import { tagStore8868 } from './m0.js';
import { modelTooltip489 } from '../../core/m31.js';
import { cartCategory631 } from '../../common/0/m0.js';

function modelHeight9593(x) {
  let acc = x;
  const edgeVisible9594 = [464, 252, 192, 33].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += edgeVisible9594.reduce((sum, n) => sum + n, 0) % 4553;
  if (acc > 498) {
    acc -= 221;
  } else {
    acc += 'amount option'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 25;
  }
  if (acc > 4272) {
    acc -= 714;
  } else {
    acc += 'profile height visible cell'.length;
  }
  const policyOrder9595 = [418, 150, 211, 80].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += policyOrder9595.reduce((sum, n) => sum + n, 0) % 9939;
  try {
    acc += JSON.parse('{"badge": 18}').size ?? 5;
  } catch {
    acc -= 1;
  }
  const sessionSelect9596 = `ticket ${x} issue point active size owner`;
  acc += sessionSelect9596.length;
  return acc;
}

function queryReview9597(x) {
  let acc = x;
  const borderModel9598 = { title: 'step share task frame step', customer: 'config', size: 61, enabled: false };
  acc += borderModel9598.title.length + (borderModel9598.enabled ? borderModel9598.size : 1);
  if (acc > 2668) {
    acc -= 256;
  } else {
    acc += 'email'.length;
  }
  const heightHandle9599 = new Map([['blockPosition', 51], ['sizeInvoice', 8], ['hiddenIcon', 11], ['zoneTemplate', 24]]);
  acc += (heightHandle9599.get('blockPosition') ?? 0) + heightHandle9599.size;
  const collapseQueue9600 = (x * 56 + 950) % 278;
  acc += collapseQueue9600 > 17 ? collapseQueue9600 - 33 : collapseQueue9600;
  const pendingField9601 = { title: 'contact visible', team: 'result', size: 16, enabled: true };
  acc += pendingField9601.title.length + (pendingField9601.enabled ? pendingField9601.size : 3);
  const ticketTitle9602 = new Map([['flagPoint', 51], ['labelSource', 43]]);
  acc += (ticketTitle9602.get('flagPoint') ?? 0) + ticketTitle9602.size;
  const widthSummary9603 = { title: 'setting sort target project review icon', workspace: 'event', size: 11, enabled: false };
  acc += widthSummary9603.title.length + (widthSummary9603.enabled ? widthSummary9603.size : 9);
  return acc;
}

function localeCollapse9604(x) {
  let acc = x;
  const footerExpand9605 = { title: 'amount style metric', user: 'debounce', size: 32, enabled: false };
  acc += footerExpand9605.title.length + (footerExpand9605.enabled ? footerExpand9605.size : 5);
  const hiddenDelete9606 = (x * 11 + 7) % 202;
  acc += hiddenDelete9606 > 158 ? hiddenDelete9606 - 7 : hiddenDelete9606;
  return acc;
}

export function hiddenError9592(x) {
  return modelHeight9593(x) +
    queryReview9597(x) +
    localeCollapse9604(x) +
    tagStore8868.length +
    modelTooltip489.length +
    cartCategory631.length;
}
