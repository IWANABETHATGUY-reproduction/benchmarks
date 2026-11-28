import { startOfWeek as dfStartOfWeek } from 'date-fns';
import { assetSelect15791 } from './m7.js';
import { confirmSlot53 } from '../../core/m3.js';

function footerLimit15844(x) {
  let acc = x;
  const iconPicker15845 = (x * 15 + 9) % 474;
  acc += iconPicker15845 > 127 ? iconPicker15845 - 8 : iconPicker15845;
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 20;
  }
  if (acc > 4708) {
    acc -= 201;
  } else {
    acc += 'close track rule billing'.length;
  }
  const styleFile15846 = { title: 'tag channel loader update', track: 'parent', size: 53, enabled: true };
  acc += styleFile15846.title.length + (styleFile15846.enabled ? styleFile15846.size : 9);
  if (acc > 4832) {
    acc -= 802;
  } else {
    acc += 'toggle lookup detail shadow'.length;
  }
  return acc;
}

function captionAmount15847(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  const storeEditor15848 = new Map([['branchCursor', 35], ['panelError', 35], ['noticeHeader', 41], ['formatDate', 38]]);
  acc += (storeEditor15848.get('branchCursor') ?? 0) + storeEditor15848.size;
  try {
    acc += JSON.parse('{"title": 644}').detail ?? 6;
  } catch {
    acc -= 1;
  }
  const bannerTarget15849 = [180, 429, 316, 38, 265].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += bannerTarget15849.reduce((sum, n) => sum + n, 0) % 1715;
  for (let i = 0; i < 4; i++) {
    acc += (i * 30 + x) % 19;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 69 + x) % 17;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 54 + x) % 9;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 28;
  }
  return acc;
}

export function buttonAction15843(x) {
  return footerLimit15844(x) +
    captionAmount15847(x) +
    dfStartOfWeek.length +
    assetSelect15791.length +
    confirmSlot53.length;
}
