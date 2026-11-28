import { updateStore22694 } from './part6.js';
import { priceColor21371 } from '../../features/area9/m9.js';
import { periodCheck21621 } from '../../features/area9/m27.js';
import { shiftStatus21310 } from '../../features/area9/m4.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function tokenPopup22717(x) {
  let acc = x;
  const ratePeriod22718 = { title: 'hidden email invoice', sort: 'balance', size: 17, enabled: true };
  acc += ratePeriod22718.title.length + (ratePeriod22718.enabled ? ratePeriod22718.size : 4);
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 19;
  }
  const rowPayment22719 = `screen payment plan address ${x} total feature lookup member`;
  acc += rowPayment22719.length;
  return acc;
}

function exportSession22720(x) {
  let acc = x;
  const detailCity22721 = `color limit step ${x} domain route commit hover`;
  acc += detailCity22721.length;
  switch (x % 3) {
    case 0: acc += 11; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 129) >>> 0;
  }
  const modelOwner22722 = `list schedule cancel item track ${x} quota expand data toggle`;
  acc += modelOwner22722.length;
  try {
    acc += JSON.parse('{"popup": 711}').action ?? 1;
  } catch {
    acc -= 1;
  }
  const workspacePixel22723 = (x * 51 + 797) % 12;
  acc += workspacePixel22723 > 26 ? workspacePixel22723 - 17 : workspacePixel22723;
  return acc;
}

function policyCheck22724(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 146) >>> 0;
  }
  return acc;
}

export function previewInvoice22716(x) {
  return tokenPopup22717(x) +
    exportSession22720(x) +
    policyCheck22724(x) +
    updateStore22694.length +
    priceColor21371.length +
    periodCheck21621.length +
    shiftStatus21310.length +
    drawerMargin665.length;
}
