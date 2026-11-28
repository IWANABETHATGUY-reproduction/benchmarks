import { settingApply27870 } from './part1.js';
import { reviewWidth26444 } from '../../features/area12/m2.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { vendorShare26969 } from '../../features/area12/m35.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { auditLimit0 } from '../../core/m0.js';

function deleteField27881(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 234) >>> 0;
  }
  const filterStream27882 = [328, 21, 326, 248, 262].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += filterStream27882.reduce((sum, n) => sum + n, 0) % 7798;
  const pickerEvent27883 = (x * 74 + 484) % 368;
  acc += pickerEvent27883 > 120 ? pickerEvent27883 - 8 : pickerEvent27883;
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 75 + x) % 8;
  }
  return acc;
}

class CaptionInvoice27884 {
  constructor(x) {
    this.x = x;
  }
  rowMetric() {
    const x = this.x;
    let acc = x;
    const chartAudit27885 = (x * 43 + 166) % 487;
  acc += chartAudit27885 > 157 ? chartAudit27885 - 20 : chartAudit27885;
    const contactConfirm27886 = `user ${x} batch point vendor menu`;
  acc += contactConfirm27886.length;
    const detailReview27887 = new Map([['categoryRange', 97], ['monthOwner', 78], ['roleLayout', 61]]);
  acc += (detailReview27887.get('categoryRange') ?? 0) + detailReview27887.size;
    const dataSchedule27888 = `thread city ${x} request digest layout order device`;
  acc += dataSchedule27888.length;
    if (acc > 1692) {
    acc -= 760;
  } else {
    acc += 'input focus close'.length;
  }
    return acc;
  }
}

export function editorDebounce27880(x) {
  return deleteField27881(x) +
    new CaptionInvoice27884(x).rowMetric() +
    settingApply27870.length +
    reviewWidth26444.length +
    headerQuery26418.length +
    vendorShare26969.length +
    cartCategory631.length +
    auditLimit0.length;
}
