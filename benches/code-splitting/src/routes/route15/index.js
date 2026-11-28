import { regionIcon8244 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { popupSeries438 } from '../../core/m28.js';

function dataSource8277(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"window": 321}').input ?? 8;
  } catch {
    acc -= 1;
  }
  const actionMarker8278 = new Map([['emailPreview', 88], ['paramParent', 39], ['borderConfig', 63]]);
  acc += (actionMarker8278.get('emailPreview') ?? 0) + actionMarker8278.size;
  const markerGroup8279 = [281, 275, 399].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += markerGroup8279.reduce((sum, n) => sum + n, 0) % 1289;
  const blockQuota8280 = `query ${x} item`;
  acc += blockQuota8280.length;
  const accountChart8281 = (x * 13 + 699) % 155;
  acc += accountChart8281 > 22 ? accountChart8281 - 32 : accountChart8281;
  try {
    acc += JSON.parse('{"config": 34}').padding ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 25;
  }
  return acc;
}

function detailMargin8282(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 92; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  const vendorThread8283 = (x * 85 + 662) % 106;
  acc += vendorThread8283 > 58 ? vendorThread8283 - 41 : vendorThread8283;
  if (acc > 2503) {
    acc -= 172;
  } else {
    acc += 'section'.length;
  }
  return acc;
}

export function loaderChild8276(x) {
  return dataSource8277(x) +
    detailMargin8282(x) +
    regionIcon8244.length +
    sizeCell8.length +
    popupSeries438.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return loaderChild8276(x);
}
