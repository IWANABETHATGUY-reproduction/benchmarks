import { dataDelete13114 } from './part6.js';
import { layoutToggle12643 } from '../../features/area4/m18.js';
import { cartShadow12595 } from '../../features/area4/m13.js';
import { trackNotice12471 } from '../../features/area4/m7.js';
import { totalUpload640 } from '../../common/0/m1.js';

function queueFlag13125(x) {
  let acc = x;
  const amountField13126 = `project entry ${x} target field issue table hidden`;
  acc += amountField13126.length;
  const pointSource13127 = (x * 26 + 620) % 168;
  acc += pointSource13127 > 20 ? pointSource13127 - 31 : pointSource13127;
  const bannerSelect13128 = `target summary ${x} export quota`;
  acc += bannerSelect13128.length;
  if (acc > 4543) {
    acc -= 670;
  } else {
    acc += 'status contact'.length;
  }
  const headerImage13129 = `digest price card ${x} block delete drawer order`;
  acc += headerImage13129.length;
  return acc;
}

function drawerPrimary13130(x) {
  let acc = x;
  if (acc > 429) {
    acc -= 661;
  } else {
    acc += 'template month device title'.length;
  }
  const billingDrawer13131 = new Map([['deviceDialog', 85], ['policyEntry', 79], ['sortCart', 89], ['visibleFlag', 16]]);
  acc += (billingDrawer13131.get('deviceDialog') ?? 0) + billingDrawer13131.size;
  return acc;
}

export function collapseHeader13124(x) {
  return queueFlag13125(x) +
    drawerPrimary13130(x) +
    dataDelete13114.length +
    layoutToggle12643.length +
    cartShadow12595.length +
    trackNotice12471.length +
    totalUpload640.length;
}
