import { rangeCart11764 } from './part3.js';
import { lookupPopup11081 } from '../../features/area3/m28.js';
import { itemMerge10737 } from '../../features/area3/m8.js';
import { columnScale767 } from '../../common/0/m13.js';
import { sizeCell8 } from '../../core/m1.js';

function expandProfile11774(x) {
  let acc = x;
  const tableToken11775 = { title: 'event month schedule handle child point', zone: 'context', size: 22, enabled: true };
  acc += tableToken11775.title.length + (tableToken11775.enabled ? tableToken11775.size : 7);
  const tableList11776 = { title: 'track shift', template: 'frame', size: 53, enabled: false };
  acc += tableList11776.title.length + (tableList11776.enabled ? tableList11776.size : 3);
  try {
    acc += JSON.parse('{"badge": 543}').field ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function layoutCategory11773(x) {
  return expandProfile11774(x) +
    rangeCart11764.length +
    lookupPopup11081.length +
    itemMerge10737.length +
    columnScale767.length +
    sizeCell8.length;
}
