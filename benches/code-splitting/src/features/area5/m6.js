import { pick as loPick, omit as loOmit, sortBy as loSortBy } from 'lodash-es';
import { rateCluster14014 } from './m2.js';
import { auditLimit0 } from '../../core/m0.js';
import { modalList805 } from '../../common/0/m14.js';

function layoutProject14115(x) {
  let acc = x;
  const viewBadge14116 = { title: 'total route status', dialog: 'popup', size: 52, enabled: false };
  acc += viewBadge14116.title.length + (viewBadge14116.enabled ? viewBadge14116.size : 4);
  const popupSort14117 = { title: 'plan shift range pending block cart', model: 'panel', size: 29, enabled: true };
  acc += popupSort14117.title.length + (popupSort14117.enabled ? popupSort14117.size : 1);
  const ownerTemplate14118 = [62, 237, 381, 476, 44, 214].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += ownerTemplate14118.reduce((sum, n) => sum + n, 0) % 3565;
  const primarySlot14119 = [227, 451, 441].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += primarySlot14119.reduce((sum, n) => sum + n, 0) % 3748;
  if (acc > 2999) {
    acc -= 570;
  } else {
    acc += 'anchor'.length;
  }
  if (acc > 2535) {
    acc -= 462;
  } else {
    acc += 'policy event size'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 13 + x) % 17;
  }
  const expandParam14120 = [308, 482, 174, 374].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += expandParam14120.reduce((sum, n) => sum + n, 0) % 9733;
  const editorSection14121 = new Map([['colorCache', 20], ['previewField', 78]]);
  acc += (editorSection14121.get('colorCache') ?? 0) + editorSection14121.size;
  return acc;
}

function tooltipPage14122(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 84; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 209) >>> 0;
  }
  const errorInvoice14123 = `request batch feature folder cluster ${x} sample sample`;
  acc += errorInvoice14123.length;
  const hoverConfirm14124 = { title: 'cart token parent badge cluster', value: 'cell', size: 51, enabled: false };
  acc += hoverConfirm14124.title.length + (hoverConfirm14124.enabled ? hoverConfirm14124.size : 3);
  const loaderSeries14125 = new Map([['tableTab', 71], ['addressUpdate', 30], ['headerExport', 72]]);
  acc += (loaderSeries14125.get('tableTab') ?? 0) + loaderSeries14125.size;
  switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 37) >>> 0;
  }
  return acc;
}

export function slotHidden14114(x) {
  return layoutProject14115(x) +
    tooltipPage14122(x) +
    loPick.length +
    loOmit.length +
    loSortBy.length +
    rateCluster14014.length +
    auditLimit0.length +
    modalList805.length;
}
