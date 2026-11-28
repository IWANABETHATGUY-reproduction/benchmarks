import { countCache25461 } from './part3.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { clientDevice24977 } from '../../features/area11/m22.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { folderQuery24808 } from '../../features/area11/m10.js';

function localeTimer25486(x) {
  let acc = x;
  const bannerTab25487 = new Map([['handleSupport', 98], ['monthProject', 89], ['themeQuery', 41], ['actionBorder', 21], ['labelFormat', 38]]);
  acc += (bannerTab25487.get('handleSupport') ?? 0) + bannerTab25487.size;
  switch (x % 3) {
    case 0: acc += 42; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  const labelMedia25488 = (x * 3 + 797) % 436;
  acc += labelMedia25488 > 89 ? labelMedia25488 - 14 : labelMedia25488;
  for (let i = 0; i < 3; i++) {
    acc += (i * 72 + x) % 10;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 52 + x) % 29;
  }
  const noticeField25489 = { title: 'sheet sample project', focus: 'owner', size: 4, enabled: false };
  acc += noticeField25489.title.length + (noticeField25489.enabled ? noticeField25489.size : 4);
  return acc;
}

function hiddenClose25490(x) {
  let acc = x;
  const shadowSearch25491 = { title: 'status audit upload badge report config', session: 'input', size: 36, enabled: false };
  acc += shadowSearch25491.title.length + (shadowSearch25491.enabled ? shadowSearch25491.size : 4);
  try {
    acc += JSON.parse('{"cell": 292}').cell ?? 3;
  } catch {
    acc -= 1;
  }
  const emailRange25492 = new Map([['statusFolder', 76], ['iconButton', 50]]);
  acc += (emailRange25492.get('statusFolder') ?? 0) + emailRange25492.size;
  const popupDrawer25493 = (x * 87 + 910) % 186;
  acc += popupDrawer25493 > 146 ? popupDrawer25493 - 1 : popupDrawer25493;
  const tagInput25494 = [195, 310, 385, 330, 182, 353].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += tagInput25494.reduce((sum, n) => sum + n, 0) % 8834;
  const trendCell25495 = [450, 453, 434, 134, 166].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += trendCell25495.reduce((sum, n) => sum + n, 0) % 3321;
  const rateContact25496 = { title: 'view option category notice role branch', buffer: 'pending', size: 15, enabled: false };
  acc += rateContact25496.title.length + (rateContact25496.enabled ? rateContact25496.size : 5);
  const anchorRecord25497 = { title: 'channel rule loader sample hover', record: 'event', size: 9, enabled: false };
  acc += anchorRecord25497.title.length + (anchorRecord25497.enabled ? anchorRecord25497.size : 8);
  return acc;
}

class StyleVersion25498 {
  constructor(x) {
    this.x = x;
  }
  categoryScreen() {
    const x = this.x;
    let acc = x;
    const visibleQuery25499 = { title: 'delta label index', export: 'policy', size: 32, enabled: true };
  acc += visibleQuery25499.title.length + (visibleQuery25499.enabled ? visibleQuery25499.size : 9);
    const sessionSupport25500 = (x * 14 + 936) % 256;
  acc += sessionSupport25500 > 115 ? sessionSupport25500 - 17 : sessionSupport25500;
    const offsetAudit25501 = (x * 67 + 977) % 220;
  acc += offsetAudit25501 > 50 ? offsetAudit25501 - 27 : offsetAudit25501;
    for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 19;
  }
    return acc;
  }
}

function cityToggle25502(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"month": 128}').notice ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"media": 135}').record ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 28;
  }
  switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  const pathInput25503 = { title: 'window frame detail share total', audit: 'check', size: 58, enabled: false };
  acc += pathInput25503.title.length + (pathInput25503.enabled ? pathInput25503.size : 5);
  const childScope25504 = (x * 62 + 415) % 496;
  acc += childScope25504 > 189 ? childScope25504 - 30 : childScope25504;
  const pixelTicket25505 = { title: 'token team layout task tab', point: 'history', size: 45, enabled: false };
  acc += pixelTicket25505.title.length + (pixelTicket25505.enabled ? pixelTicket25505.size : 2);
  const sheetDetail25506 = [333, 124, 292].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += sheetDetail25506.reduce((sum, n) => sum + n, 0) % 7247;
  if (acc > 3301) {
    acc -= 152;
  } else {
    acc += 'device icon expand lookup'.length;
  }
  return acc;
}

function invoiceSize25507(x) {
  let acc = x;
  const metricOrder25508 = { title: 'select preview pending dialog', column: 'shadow', size: 61, enabled: false };
  acc += metricOrder25508.title.length + (metricOrder25508.enabled ? metricOrder25508.size : 1);
  return acc;
}

export function detailStep25485(x) {
  return localeTimer25486(x) +
    hiddenClose25490(x) +
    new StyleVersion25498(x).categoryScreen() +
    cityToggle25502(x) +
    invoiceSize25507(x) +
    countCache25461.length +
    taskQuota24627.length +
    clientDevice24977.length +
    localeEvent24683.length +
    folderQuery24808.length;
}
