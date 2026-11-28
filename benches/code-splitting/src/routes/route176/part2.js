import { bufferSeries31297 } from './part3.js';
import { anchorTooltip29939 } from '../../features/area14/m5.js';
import { sheetTrack30042 } from '../../features/area14/m12.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { anchorZone29912 } from '../../features/area14/m2.js';
import { drawerMargin665 } from '../../common/0/m5.js';
import { auditLimit0 } from '../../core/m0.js';

function errorBanner31303(x) {
  let acc = x;
  const sortAddress31304 = (x * 84 + 252) % 254;
  acc += sortAddress31304 > 131 ? sortAddress31304 - 24 : sortAddress31304;
  const pageQueue31305 = { title: 'format number section expand row dialog', editor: 'header', size: 4, enabled: false };
  acc += pageQueue31305.title.length + (pageQueue31305.enabled ? pageQueue31305.size : 2);
  const titleFrame31306 = new Map([['contentParent', 8], ['clientMedia', 39], ['handleParam', 87]]);
  acc += (titleFrame31306.get('contentParent') ?? 0) + titleFrame31306.size;
  const customerCluster31307 = [381, 282, 55].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += customerCluster31307.reduce((sum, n) => sum + n, 0) % 6425;
  return acc;
}

function childTitle31308(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"index": 430}').month ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"primary": 72}').template ?? 4;
  } catch {
    acc -= 1;
  }
  const exportMonth31309 = `image role handle media ${x} store height total row commit`;
  acc += exportMonth31309.length;
  return acc;
}

function tableWidth31310(x) {
  let acc = x;
  if (acc > 1452) {
    acc -= 866;
  } else {
    acc += 'confirm range'.length;
  }
  const frameUser31311 = new Map([['vendorModal', 19], ['mediaStyle', 25], ['listFocus', 86], ['scopeQuery', 28], ['previewEditor', 65]]);
  acc += (frameUser31311.get('vendorModal') ?? 0) + frameUser31311.size;
  switch (x % 5) {
    case 0: acc += 55; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 248) >>> 0;
  }
  try {
    acc += JSON.parse('{"message": 594}').notice ?? 4;
  } catch {
    acc -= 1;
  }
  const listOffset31312 = { title: 'account report', event: 'content', size: 63, enabled: false };
  acc += listOffset31312.title.length + (listOffset31312.enabled ? listOffset31312.size : 7);
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 29;
  }
  const calendarRule31313 = (x * 95 + 57) % 334;
  acc += calendarRule31313 > 45 ? calendarRule31313 - 36 : calendarRule31313;
  const codeMode31314 = [44, 192, 222, 396, 381, 475].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += codeMode31314.reduce((sum, n) => sum + n, 0) % 5771;
  return acc;
}

export function stepCursor31302(x) {
  return errorBanner31303(x) +
    childTitle31308(x) +
    tableWidth31310(x) +
    bufferSeries31297.length +
    anchorTooltip29939.length +
    sheetTrack30042.length +
    dialogTooltip29882.length +
    anchorZone29912.length +
    drawerMargin665.length +
    auditLimit0.length;
}
