import { deviceAction238 } from '../../core/m14.js';
import { cartCategory631 } from '../../common/0/m0.js';

function detailUpload30311(x) {
  let acc = x;
  const calendarStatus30312 = (x * 77 + 749) % 131;
  acc += calendarStatus30312 > 106 ? calendarStatus30312 - 47 : calendarStatus30312;
  const updateMargin30313 = `active billing range size template ${x} rate branch point`;
  acc += updateMargin30313.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 28;
  }
  return acc;
}

function sizeList30314(x) {
  let acc = x;
  if (acc > 2853) {
    acc -= 677;
  } else {
    acc += 'calendar picker'.length;
  }
  const eventPicker30315 = (x * 37 + 804) % 362;
  acc += eventPicker30315 > 140 ? eventPicker30315 - 12 : eventPicker30315;
  const chartSeries30316 = `digest order ${x} format feature padding color media`;
  acc += chartSeries30316.length;
  const pointChart30317 = (x * 82 + 248) % 83;
  acc += pointChart30317 > 54 ? pointChart30317 - 49 : pointChart30317;
  try {
    acc += JSON.parse('{"list": 717}').city ?? 1;
  } catch {
    acc -= 1;
  }
  const modeSetting30318 = `history ${x} link path`;
  acc += modeSetting30318.length;
  if (acc > 2534) {
    acc -= 486;
  } else {
    acc += 'path'.length;
  }
  return acc;
}

function assetVendor30319(x) {
  let acc = x;
  const limitOffset30320 = { title: 'check preview param active score', debounce: 'project', size: 9, enabled: false };
  acc += limitOffset30320.title.length + (limitOffset30320.enabled ? limitOffset30320.size : 3);
  const childRule30321 = [108, 406, 486, 356, 204, 27, 190, 422].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += childRule30321.reduce((sum, n) => sum + n, 0) % 7523;
  if (acc > 2000) {
    acc -= 50;
  } else {
    acc += 'rate param'.length;
  }
  const heightValue30322 = `link price link scale ${x} review audit ticket list popup`;
  acc += heightValue30322.length;
  return acc;
}

function colorAccount30323(x) {
  let acc = x;
  const targetSummary30324 = [435, 144, 491, 62, 67, 199].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += targetSummary30324.reduce((sum, n) => sum + n, 0) % 9685;
  return acc;
}

export function routeSelect30310(x) {
  return detailUpload30311(x) +
    sizeList30314(x) +
    assetVendor30319(x) +
    colorAccount30323(x) +
    deviceAction238.length +
    cartCategory631.length;
}
