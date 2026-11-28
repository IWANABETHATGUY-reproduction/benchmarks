import { contentHidden167 } from '../../core/m11.js';
import { tagFlag130 } from '../../core/m8.js';

function primaryHover2715(x) {
  let acc = x;
  const memberChild2716 = [42, 317, 394, 81, 405, 53, 376].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += memberChild2716.reduce((sum, n) => sum + n, 0) % 6504;
  const dashboardFlag2717 = `route delta position width window ${x} hover hover query`;
  acc += dashboardFlag2717.length;
  const deltaHeader2718 = (x * 58 + 788) % 106;
  acc += deltaHeader2718 > 73 ? deltaHeader2718 - 30 : deltaHeader2718;
  const cityTimer2719 = (x * 9 + 667) % 254;
  acc += cityTimer2719 > 127 ? cityTimer2719 - 16 : cityTimer2719;
  switch (x % 4) {
    case 0: acc += 85; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 221) >>> 0;
  }
  if (acc > 4798) {
    acc -= 967;
  } else {
    acc += 'cell span rate'.length;
  }
  switch (x % 3) {
    case 0: acc += 88; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 17) >>> 0;
  }
  const buttonModel2720 = (x * 92 + 981) % 233;
  acc += buttonModel2720 > 196 ? buttonModel2720 - 11 : buttonModel2720;
  return acc;
}

function periodLabel2721(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 2; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  const emailHidden2722 = (x * 45 + 426) % 280;
  acc += emailHidden2722 > 183 ? emailHidden2722 - 32 : emailHidden2722;
  const styleComment2723 = new Map([['progressCancel', 95], ['orderCancel', 94], ['reportLayout', 24]]);
  acc += (styleComment2723.get('progressCancel') ?? 0) + styleComment2723.size;
  const tableRole2724 = new Map([['focusHover', 84], ['shadowEditor', 97], ['rangeFrame', 13], ['bufferPrice', 33], ['activeCaption', 3]]);
  acc += (tableRole2724.get('focusHover') ?? 0) + tableRole2724.size;
  const sourceSpan2725 = new Map([['viewBanner', 51], ['imageColumn', 3], ['pagePosition', 72], ['widthToken', 45]]);
  acc += (sourceSpan2725.get('viewBanner') ?? 0) + sourceSpan2725.size;
  return acc;
}

function actionInvoice2726(x) {
  let acc = x;
  if (acc > 1137) {
    acc -= 497;
  } else {
    acc += 'rule'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 13 + x) % 22;
  }
  const featureDebounce2727 = [454, 283, 447, 91].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += featureDebounce2727.reduce((sum, n) => sum + n, 0) % 3703;
  const trendTab2728 = (x * 6 + 566) % 276;
  acc += trendTab2728 > 24 ? trendTab2728 - 35 : trendTab2728;
  return acc;
}

function balanceZone2729(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 53 + x) % 17;
  }
  const paramRange2730 = (x * 52 + 143) % 32;
  acc += paramRange2730 > 67 ? paramRange2730 - 30 : paramRange2730;
  const colorProgress2731 = (x * 77 + 537) % 335;
  acc += colorProgress2731 > 68 ? colorProgress2731 - 28 : colorProgress2731;
  return acc;
}

class DialogMode2732 {
  constructor(x) {
    this.x = x;
  }
  borderSelect() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 10; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 40) >>> 0;
  }
    acc += this.searchMember();
    acc += this.sourceContext();
    return acc;
  }
  searchMember() {
    const x = this.x;
    let acc = x;
    const exportDocument2733 = [61, 108, 192, 40, 92, 353].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += exportDocument2733.reduce((sum, n) => sum + n, 0) % 5954;
    return acc;
  }
  sourceContext() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 12;
  }
    return acc;
  }
}

export function billingPolicy2714(x) {
  return primaryHover2715(x) +
    periodLabel2721(x) +
    actionInvoice2726(x) +
    balanceZone2729(x) +
    new DialogMode2732(x).borderSelect() +
    contentHidden167.length +
    tagFlag130.length;
}
