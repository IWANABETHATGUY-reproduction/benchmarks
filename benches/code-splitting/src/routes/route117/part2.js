import { parentTheme22590 } from './part3.js';
import { boundSort21681 } from '../../features/area9/m31.js';
import { shiftStatus21310 } from '../../features/area9/m4.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { itemNumber21743 } from '../../features/area9/m35.js';
import { domainCustomer819 } from '../../common/0/m15.js';

function workspaceMetric22601(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 31;
  }
  switch (x % 5) {
    case 0: acc += 2; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 18) >>> 0;
  }
  const uploadReport22602 = `preview header size param batch ${x} primary`;
  acc += uploadReport22602.length;
  switch (x % 4) {
    case 0: acc += 8; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 7) >>> 0;
  }
  const progressStyle22603 = [91, 231, 422, 284, 255].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += progressStyle22603.reduce((sum, n) => sum + n, 0) % 5118;
  const priceRegion22604 = { title: 'tag panel export project payment email', store: 'dashboard', size: 3, enabled: true };
  acc += priceRegion22604.title.length + (priceRegion22604.enabled ? priceRegion22604.size : 1);
  return acc;
}

export function buttonPrimary22600(x) {
  return workspaceMetric22601(x) +
    parentTheme22590.length +
    boundSort21681.length +
    shiftStatus21310.length +
    pickerColor21299.length +
    itemNumber21743.length +
    domainCustomer819.length;
}
