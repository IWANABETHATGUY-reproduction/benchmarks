import { optionEdge69 } from '../../core/m4.js';
import { cartCategory631 } from './m0.js';

function offsetClient1267(x) {
  let acc = x;
  const menuAction1268 = `upload region ${x} policy size`;
  acc += menuAction1268.length;
  const rangeCell1269 = { title: 'zone message', number: 'price', size: 51, enabled: false };
  acc += rangeCell1269.title.length + (rangeCell1269.enabled ? rangeCell1269.size : 3);
  if (acc > 3095) {
    acc -= 518;
  } else {
    acc += 'width color'.length;
  }
  if (acc > 2969) {
    acc -= 164;
  } else {
    acc += 'session'.length;
  }
  return acc;
}

function hiddenHistory1270(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 172) >>> 0;
  }
  return acc;
}

export function workspaceRegion1266(x) {
  return offsetClient1267(x) +
    hiddenHistory1270(x) +
    optionEdge69.length +
    cartCategory631.length;
}
