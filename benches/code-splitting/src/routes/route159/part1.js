import { limitBadge29078 } from './part2.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { loaderHandle28720 } from '../../features/area13/m27.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { rangePolicy28427 } from '../../features/area13/m9.js';

function badgeCache29087(x) {
  let acc = x;
  const pointTask29088 = { title: 'metric quota report banner', order: 'cache', size: 41, enabled: true };
  acc += pointTask29088.title.length + (pointTask29088.enabled ? pointTask29088.size : 5);
  const editorContact29089 = [194, 32, 268, 207, 402, 479, 222, 183].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += editorContact29089.reduce((sum, n) => sum + n, 0) % 7651;
  if (acc > 3606) {
    acc -= 370;
  } else {
    acc += 'scope cluster result'.length;
  }
  const queueLoader29090 = `modal cell width parent ${x} index shift month vendor theme`;
  acc += queueLoader29090.length;
  const menuChart29091 = `record ${x} media hover size zone`;
  acc += menuChart29091.length;
  const invoiceCancel29092 = [325, 262, 176, 354, 298, 133, 411].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += invoiceCancel29092.reduce((sum, n) => sum + n, 0) % 2839;
  return acc;
}

function mediaSize29093(x) {
  let acc = x;
  const pendingBadge29094 = `notice media span flag select ${x} offset`;
  acc += pendingBadge29094.length;
  const reportScreen29095 = (x * 81 + 839) % 442;
  acc += reportScreen29095 > 19 ? reportScreen29095 - 43 : reportScreen29095;
  const panelContent29096 = `header select dashboard source digest ${x} child item error comment cancel`;
  acc += panelContent29096.length;
  const planScope29097 = [167, 462, 243, 389, 390, 487, 417, 490].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += planScope29097.reduce((sum, n) => sum + n, 0) % 6295;
  return acc;
}

export function emailCity29086(x) {
  return badgeCache29087(x) +
    mediaSize29093(x) +
    limitBadge29078.length +
    badgeContact28307.length +
    loaderHandle28720.length +
    boundDocument28260.length +
    rangePolicy28427.length;
}
