import { deleteFocus31420 } from './part2.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { anchorTooltip29939 } from '../../features/area14/m5.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { viewEmail1734 } from '../../common/1/m80.js';

function dateEvent31445(x) {
  let acc = x;
  const orderRule31446 = `frame anchor ${x} buffer screen`;
  acc += orderRule31446.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 21 + x) % 17;
  }
  const memberCustomer31447 = { title: 'file block store chart popup progress', ticket: 'template', size: 18, enabled: false };
  acc += memberCustomer31447.title.length + (memberCustomer31447.enabled ? memberCustomer31447.size : 5);
  return acc;
}

function windowOption31448(x) {
  let acc = x;
  const markerToggle31449 = (x * 54 + 267) % 318;
  acc += markerToggle31449 > 50 ? markerToggle31449 - 35 : markerToggle31449;
  switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 254) >>> 0;
  }
  const iconEvent31450 = { title: 'debounce shift month role debounce', amount: 'plan', size: 29, enabled: true };
  acc += iconEvent31450.title.length + (iconEvent31450.enabled ? iconEvent31450.size : 4);
  switch (x % 4) {
    case 0: acc += 86; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 126) >>> 0;
  }
  try {
    acc += JSON.parse('{"header": 972}').delete ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 18;
  }
  const indexVisible31451 = [408, 67, 38, 495, 61, 137, 333, 449].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += indexVisible31451.reduce((sum, n) => sum + n, 0) % 1769;
  try {
    acc += JSON.parse('{"customer": 806}').point ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function blockScale31444(x) {
  return dateEvent31445(x) +
    windowOption31448(x) +
    deleteFocus31420.length +
    accountMetric29926.length +
    anchorTooltip29939.length +
    dialogTooltip29882.length +
    viewEmail1734.length;
}
