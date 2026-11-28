import { progressCursor17403 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { scheduleEditor116 } from '../../core/m6.js';

function tablePicker17454(x) {
  let acc = x;
  const boundTable17455 = { title: 'footer total', hover: 'debounce', size: 24, enabled: false };
  acc += boundTable17455.title.length + (boundTable17455.enabled ? boundTable17455.size : 3);
  const dataFeature17456 = `rate ${x} width panel`;
  acc += dataFeature17456.length;
  if (acc > 1046) {
    acc -= 883;
  } else {
    acc += 'margin tooltip'.length;
  }
  return acc;
}

function anchorCheck17457(x) {
  let acc = x;
  const updateTheme17458 = { title: 'step label audit item page', item: 'height', size: 9, enabled: true };
  acc += updateTheme17458.title.length + (updateTheme17458.enabled ? updateTheme17458.size : 1);
  const dateChild17459 = (x * 13 + 508) % 464;
  acc += dateChild17459 > 71 ? dateChild17459 - 47 : dateChild17459;
  const clientLayout17460 = { title: 'channel address editor mode support cluster', ticket: 'invoice', size: 45, enabled: false };
  acc += clientLayout17460.title.length + (clientLayout17460.enabled ? clientLayout17460.size : 3);
  if (acc > 3244) {
    acc -= 914;
  } else {
    acc += 'billing'.length;
  }
  const checkCity17461 = (x * 41 + 930) % 296;
  acc += checkCity17461 > 136 ? checkCity17461 - 17 : checkCity17461;
  const footerPrimary17462 = (x * 48 + 452) % 479;
  acc += footerPrimary17462 > 194 ? footerPrimary17462 - 36 : footerPrimary17462;
  return acc;
}

function slotRequest17463(x) {
  let acc = x;
  const accountCursor17464 = [70, 277, 16, 294, 97, 280].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += accountCursor17464.reduce((sum, n) => sum + n, 0) % 5380;
  for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 7;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 16;
  }
  const queueHover17465 = (x * 61 + 33) % 288;
  acc += queueHover17465 > 58 ? queueHover17465 - 9 : queueHover17465;
  return acc;
}

export function sampleThread17453(x) {
  return tablePicker17454(x) +
    anchorCheck17457(x) +
    slotRequest17463(x) +
    progressCursor17403.length +
    auditLimit0.length +
    scheduleEditor116.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return sampleThread17453(x) + widget.default(x);
}
