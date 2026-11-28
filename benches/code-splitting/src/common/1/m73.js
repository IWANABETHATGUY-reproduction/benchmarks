import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../0/m0.js';

function summaryBuffer1585(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"section": 470}').queue ?? 4;
  } catch {
    acc -= 1;
  }
  const localeSpan1586 = new Map([['sortBorder', 85], ['queryWidth', 22], ['roleTitle', 4], ['focusUpdate', 45], ['scoreCache', 34]]);
  acc += (localeSpan1586.get('sortBorder') ?? 0) + localeSpan1586.size;
  try {
    acc += JSON.parse('{"flag": 610}').asset ?? 1;
  } catch {
    acc -= 1;
  }
  const expandFocus1587 = { title: 'history step customer media', trend: 'cart', size: 17, enabled: true };
  acc += expandFocus1587.title.length + (expandFocus1587.enabled ? expandFocus1587.size : 8);
  const totalCancel1588 = `action dialog document ${x} bound`;
  acc += totalCancel1588.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 22;
  }
  const scheduleMarker1589 = new Map([['bannerStyle', 47], ['pointScreen', 26], ['featureTheme', 91], ['eventVendor', 42], ['branchBanner', 77]]);
  acc += (scheduleMarker1589.get('bannerStyle') ?? 0) + scheduleMarker1589.size;
  return acc;
}

export function dialogSpan1584(x) {
  return summaryBuffer1585(x) +
    auditLimit0.length +
    cartCategory631.length;
}
