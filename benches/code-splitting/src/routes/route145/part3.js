import { themeSample27188 } from './part4.js';
import { indexPayment26650 } from '../../features/area12/m10.js';
import { reviewWidth26444 } from '../../features/area12/m2.js';
import { projectEdge26777 } from '../../features/area12/m22.js';
import { deleteMenu1091 } from '../../common/0/m35.js';

function captionFlag27210(x) {
  let acc = x;
  if (acc > 611) {
    acc -= 176;
  } else {
    acc += 'modal'.length;
  }
  if (acc > 219) {
    acc -= 714;
  } else {
    acc += 'comment'.length;
  }
  const addressClient27211 = (x * 23 + 771) % 296;
  acc += addressClient27211 > 184 ? addressClient27211 - 9 : addressClient27211;
  const offsetInvoice27212 = [374, 71, 198, 439, 362, 217].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += offsetInvoice27212.reduce((sum, n) => sum + n, 0) % 1523;
  if (acc > 2038) {
    acc -= 698;
  } else {
    acc += 'progress chart'.length;
  }
  const borderFlag27213 = (x * 43 + 637) % 475;
  acc += borderFlag27213 > 193 ? borderFlag27213 - 31 : borderFlag27213;
  return acc;
}

function hoverOrder27214(x) {
  let acc = x;
  if (acc > 3178) {
    acc -= 981;
  } else {
    acc += 'item screen export comment'.length;
  }
  return acc;
}

export function collapseDigest27209(x) {
  return captionFlag27210(x) +
    hoverOrder27214(x) +
    themeSample27188.length +
    indexPayment26650.length +
    reviewWidth26444.length +
    projectEdge26777.length +
    deleteMenu1091.length;
}
