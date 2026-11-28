import { periodToken31502 } from './part7.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { anchorTooltip29939 } from '../../features/area14/m5.js';
import { routeMessage30153 } from '../../features/area14/m21.js';
import { sheetTrack30042 } from '../../features/area14/m12.js';

function ruleModal31511(x) {
  let acc = x;
  const trendDetail31512 = (x * 59 + 205) % 124;
  acc += trendDetail31512 > 104 ? trendDetail31512 - 17 : trendDetail31512;
  const themeColor31513 = `param ${x} order table`;
  acc += themeColor31513.length;
  switch (x % 3) {
    case 0: acc += 91; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 172) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 8;
  }
  const bannerDomain31514 = `tooltip label picker ${x} summary parent device`;
  acc += bannerDomain31514.length;
  if (acc > 3695) {
    acc -= 64;
  } else {
    acc += 'size'.length;
  }
  switch (x % 4) {
    case 0: acc += 20; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 175) >>> 0;
  }
  return acc;
}

class SpanView31515 {
  constructor(x) {
    this.x = x;
  }
  digestCode() {
    const x = this.x;
    let acc = x;
    const screenList31516 = [119, 292, 121].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += screenList31516.reduce((sum, n) => sum + n, 0) % 3637;
    const sizePadding31517 = [348, 434, 328, 427, 1].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += sizePadding31517.reduce((sum, n) => sum + n, 0) % 7929;
    const iconVendor31518 = { title: 'sheet content', display: 'style', size: 20, enabled: false };
  acc += iconVendor31518.title.length + (iconVendor31518.enabled ? iconVendor31518.size : 8);
    const updateCollapse31519 = (x * 55 + 224) % 426;
  acc += updateCollapse31519 > 47 ? updateCollapse31519 - 47 : updateCollapse31519;
    acc += this.invoicePrice();
    return acc;
  }
  invoicePrice() {
    const x = this.x;
    let acc = x;
    const categoryPrice31520 = `display modal stream review ${x} branch shift span`;
  acc += categoryPrice31520.length;
    const draftValue31521 = [457, 49, 125, 193, 399, 87].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += draftValue31521.reduce((sum, n) => sum + n, 0) % 2369;
    const updateChannel31522 = { title: 'sample cache export ticket', route: 'metric', size: 23, enabled: true };
  acc += updateChannel31522.title.length + (updateChannel31522.enabled ? updateChannel31522.size : 6);
    const eventScreen31523 = `channel ${x} rule list title`;
  acc += eventScreen31523.length;
    return acc;
  }
}

export function handleRegion31510(x) {
  return ruleModal31511(x) +
    new SpanView31515(x).digestCode() +
    periodToken31502.length +
    dialogTooltip29882.length +
    anchorTooltip29939.length +
    routeMessage30153.length +
    sheetTrack30042.length;
}
