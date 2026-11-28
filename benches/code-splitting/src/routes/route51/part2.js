import { buttonConfig12381 } from '../../features/area4/m1.js';
import { paramBilling12723 } from '../../features/area4/m24.js';
import { cartCategory631 } from '../../common/0/m0.js';

class QueryInput13320 {
  constructor(x) {
    this.x = x;
  }
  iconMargin() {
    const x = this.x;
    let acc = x;
    const categoryUser13321 = (x * 47 + 157) % 55;
  acc += categoryUser13321 > 70 ? categoryUser13321 - 38 : categoryUser13321;
    if (acc > 4547) {
    acc -= 129;
  } else {
    acc += 'cluster event city detail'.length;
  }
    const monthScale13322 = new Map([['trackToggle', 24], ['streamCursor', 92], ['deleteLimit', 31], ['footerDisplay', 14]]);
  acc += (monthScale13322.get('trackToggle') ?? 0) + monthScale13322.size;
    switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 186) >>> 0;
  }
    return acc;
  }
}

function chartSetting13323(x) {
  let acc = x;
  const cursorValue13324 = [105, 439, 231, 205, 273].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += cursorValue13324.reduce((sum, n) => sum + n, 0) % 9263;
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 171) >>> 0;
  }
  const addressUpload13325 = { title: 'timer sample track check input', trend: 'card', size: 28, enabled: false };
  acc += addressUpload13325.title.length + (addressUpload13325.enabled ? addressUpload13325.size : 6);
  const colorDialog13326 = { title: 'cluster lookup', number: 'delete', size: 59, enabled: false };
  acc += colorDialog13326.title.length + (colorDialog13326.enabled ? colorDialog13326.size : 1);
  const titleFlag13327 = { title: 'result size update param store quota', date: 'account', size: 2, enabled: true };
  acc += titleFlag13327.title.length + (titleFlag13327.enabled ? titleFlag13327.size : 6);
  for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 30;
  }
  return acc;
}

export function configTotal13319(x) {
  return new QueryInput13320(x).iconMargin() +
    chartSetting13323(x) +
    buttonConfig12381.length +
    paramBilling12723.length +
    cartCategory631.length;
}
