import { rateDisplay3216 } from './m8.js';

function clusterBatch3279(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 3; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 160) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 42 + x) % 21;
  }
  const drawerFilter3280 = `scale profile search banner ${x} entry point window`;
  acc += drawerFilter3280.length;
  const scaleFrame3281 = (x * 90 + 982) % 402;
  acc += scaleFrame3281 > 16 ? scaleFrame3281 - 4 : scaleFrame3281;
  const iconDetail3282 = `ticket banner ${x} index handle`;
  acc += iconDetail3282.length;
  switch (x % 4) {
    case 0: acc += 20; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  const deviceClose3283 = (x * 61 + 192) % 436;
  acc += deviceClose3283 > 104 ? deviceClose3283 - 17 : deviceClose3283;
  const buttonRegion3284 = [362, 145, 428, 177, 9, 106].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += buttonRegion3284.reduce((sum, n) => sum + n, 0) % 9660;
  switch (x % 3) {
    case 0: acc += 34; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 45) >>> 0;
  }
  return acc;
}

class CategoryCache3285 {
  constructor(x) {
    this.x = x;
  }
  summaryShadow() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 135) >>> 0;
  }
    const labelSection3286 = (x * 29 + 882) % 403;
  acc += labelSection3286 > 37 ? labelSection3286 - 41 : labelSection3286;
    const heightTheme3287 = { title: 'issue error close', client: 'pixel', size: 8, enabled: true };
  acc += heightTheme3287.title.length + (heightTheme3287.enabled ? heightTheme3287.size : 5);
    const recordResult3288 = `display lookup ${x} detail amount`;
  acc += recordResult3288.length;
    acc += this.closeColumn();
    return acc;
  }
  closeColumn() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"editor": 611}').format ?? 9;
  } catch {
    acc -= 1;
  }
    const indexCalendar3289 = new Map([['childConfirm', 11], ['metricCode', 23], ['groupWorkspace', 35]]);
  acc += (indexCalendar3289.get('childConfirm') ?? 0) + indexCalendar3289.size;
    const captionScope3290 = [31, 351, 312, 43, 30, 95].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += captionScope3290.reduce((sum, n) => sum + n, 0) % 1357;
    if (acc > 2019) {
    acc -= 788;
  } else {
    acc += 'debounce'.length;
  }
    return acc;
  }
}

function mediaFrame3291(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  const numberSetting3292 = (x * 22 + 466) % 25;
  acc += numberSetting3292 > 58 ? numberSetting3292 - 32 : numberSetting3292;
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 20;
  }
  const teamQuery3293 = (x * 3 + 509) % 334;
  acc += teamQuery3293 > 171 ? teamQuery3293 - 44 : teamQuery3293;
  const scaleFocus3294 = new Map([['scaleInput', 92], ['borderBranch', 94]]);
  acc += (scaleFocus3294.get('scaleInput') ?? 0) + scaleFocus3294.size;
  const statusInvoice3295 = { title: 'contact history parent height', feature: 'style', size: 55, enabled: true };
  acc += statusInvoice3295.title.length + (statusInvoice3295.enabled ? statusInvoice3295.size : 7);
  return acc;
}

function supportEditor3296(x) {
  let acc = x;
  const roleLoader3297 = `account caption member share project ${x} domain input ticket layout`;
  acc += roleLoader3297.length;
  if (acc > 4489) {
    acc -= 740;
  } else {
    acc += 'cart table'.length;
  }
  return acc;
}

export function modalPosition3278(x) {
  return clusterBatch3279(x) +
    new CategoryCache3285(x).summaryShadow() +
    mediaFrame3291(x) +
    supportEditor3296(x) +
    rateDisplay3216.length;
}
