import { editorPending25073 } from '../../features/area11/m30.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';

function paymentRow25742(x) {
  let acc = x;
  const themeDebounce25743 = `track menu edge owner active ${x} task commit block color`;
  acc += themeDebounce25743.length;
  const scaleCheck25744 = `merge ${x} card owner`;
  acc += scaleCheck25744.length;
  const shiftChild25745 = (x * 88 + 742) % 468;
  acc += shiftChild25745 > 195 ? shiftChild25745 - 42 : shiftChild25745;
  return acc;
}

function displayContent25746(x) {
  let acc = x;
  if (acc > 1644) {
    acc -= 534;
  } else {
    acc += 'slot'.length;
  }
  const ownerClose25747 = (x * 20 + 200) % 46;
  acc += ownerClose25747 > 142 ? ownerClose25747 - 22 : ownerClose25747;
  const queueActive25748 = `close ${x} upload device tab tooltip`;
  acc += queueActive25748.length;
  const invoiceLink25749 = [238, 210, 348, 164].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += invoiceLink25749.reduce((sum, n) => sum + n, 0) % 7490;
  const modelDrawer25750 = (x * 14 + 458) % 435;
  acc += modelDrawer25750 > 82 ? modelDrawer25750 - 38 : modelDrawer25750;
  const trendOrder25751 = (x * 68 + 266) % 27;
  acc += trendOrder25751 > 179 ? trendOrder25751 - 45 : trendOrder25751;
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 30;
  }
  return acc;
}

class LabelPlan25752 {
  constructor(x) {
    this.x = x;
  }
  summaryParam() {
    const x = this.x;
    let acc = x;
    const modeSpan25753 = (x * 59 + 21) % 395;
  acc += modeSpan25753 > 28 ? modeSpan25753 - 23 : modeSpan25753;
    if (acc > 3059) {
    acc -= 573;
  } else {
    acc += 'anchor'.length;
  }
    const pointList25754 = `cluster header scale policy ${x} source issue`;
  acc += pointList25754.length;
    acc += this.digestIndex();
    return acc;
  }
  digestIndex() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 179) >>> 0;
  }
    const checkReport25755 = [136, 90, 452, 161].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += checkReport25755.reduce((sum, n) => sum + n, 0) % 1181;
    const reviewFolder25756 = new Map([['footerWorkspace', 98], ['imageModel', 55], ['recordBorder', 56]]);
  acc += (reviewFolder25756.get('footerWorkspace') ?? 0) + reviewFolder25756.size;
    return acc;
  }
}

export function billingLocale25741(x) {
  return paymentRow25742(x) +
    displayContent25746(x) +
    new LabelPlan25752(x).summaryParam() +
    editorPending25073.length +
    noticeUpdate24639.length;
}
