import { indexTag28204 } from './part3.js';
import { panelScreen26671 } from '../../features/area12/m13.js';
import { handleConfirm27070 } from '../../features/area12/m39.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { styleRequest26558 } from '../../features/area12/m7.js';
import { dataRegion858 } from '../../common/0/m18.js';

function dataCard28216(x) {
  let acc = x;
  const countImage28217 = `item sample rate workspace plan ${x} address primary contact popup`;
  acc += countImage28217.length;
  const pricePrice28218 = new Map([['dateTag', 49], ['collapseBatch', 67], ['collapseIndex', 6], ['tabStyle', 5]]);
  acc += (pricePrice28218.get('dateTag') ?? 0) + pricePrice28218.size;
  const chartFormat28219 = [215, 444, 97, 448, 173].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += chartFormat28219.reduce((sum, n) => sum + n, 0) % 7050;
  try {
    acc += JSON.parse('{"dashboard": 284}').item ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function errorTarget28215(x) {
  return dataCard28216(x) +
    indexTag28204.length +
    panelScreen26671.length +
    handleConfirm27070.length +
    headerQuery26418.length +
    styleRequest26558.length +
    dataRegion858.length;
}
