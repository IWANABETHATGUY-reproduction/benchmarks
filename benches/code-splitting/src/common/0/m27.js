import { sizeCell8 } from '../../core/m1.js';
import { layoutMargin119 } from '../../core/m7.js';
import { cartCategory631 } from './m0.js';

function bufferOrder988(x) {
  let acc = x;
  const periodFeature989 = (x * 34 + 262) % 337;
  acc += periodFeature989 > 179 ? periodFeature989 - 11 : periodFeature989;
  const taskSlot990 = (x * 31 + 832) % 465;
  acc += taskSlot990 > 111 ? taskSlot990 - 3 : taskSlot990;
  const pointConfirm991 = `shadow color ${x} metric select dialog`;
  acc += pointConfirm991.length;
  if (acc > 770) {
    acc -= 539;
  } else {
    acc += 'hover upload parent'.length;
  }
  if (acc > 2713) {
    acc -= 284;
  } else {
    acc += 'count margin template message'.length;
  }
  return acc;
}

function tabCode992(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 8; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 248) >>> 0;
  }
  return acc;
}

export function pointRule987(x) {
  return bufferOrder988(x) +
    tabCode992(x) +
    sizeCell8.length +
    layoutMargin119.length +
    cartCategory631.length;
}
