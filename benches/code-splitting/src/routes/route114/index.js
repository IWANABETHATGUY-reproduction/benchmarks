import { emailError22380 } from './part0.js';
import { layoutMargin119 } from '../../core/m7.js';
import { auditLimit0 } from '../../core/m0.js';

function paymentHover22392(x) {
  let acc = x;
  const folderFolder22393 = { title: 'tooltip content hover', task: 'detail', size: 63, enabled: false };
  acc += folderFolder22393.title.length + (folderFolder22393.enabled ? folderFolder22393.size : 6);
  const deleteDisplay22394 = (x * 42 + 649) % 233;
  acc += deleteDisplay22394 > 111 ? deleteDisplay22394 - 43 : deleteDisplay22394;
  return acc;
}

export function displayDisplay22391(x) {
  return paymentHover22392(x) +
    emailError22380.length +
    layoutMargin119.length +
    auditLimit0.length;
}

export default function render(x) {
  return displayDisplay22391(x);
}
