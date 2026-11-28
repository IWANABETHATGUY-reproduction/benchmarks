import { fromEvent as rxFromEvent, filter as rxFilter } from 'rxjs';
import { boundDocument28260 } from './m0.js';
import { routePosition332 } from '../../core/m20.js';
import { cartCategory631 } from '../../common/0/m0.js';

function billingInvoice28361(x) {
  let acc = x;
  if (acc > 1451) {
    acc -= 907;
  } else {
    acc += 'account target padding'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 25;
  }
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 57) >>> 0;
  }
  const styleThread28362 = [72, 291, 68, 206, 180, 166, 326].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += styleThread28362.reduce((sum, n) => sum + n, 0) % 2405;
  const billingCaption28363 = [50, 355, 0, 109].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += billingCaption28363.reduce((sum, n) => sum + n, 0) % 250;
  const deleteRate28364 = (x * 47 + 974) % 245;
  acc += deleteRate28364 > 81 ? deleteRate28364 - 43 : deleteRate28364;
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  const indexPlan28365 = new Map([['tokenNotice', 97], ['uploadTotal', 81], ['cacheChannel', 15]]);
  acc += (indexPlan28365.get('tokenNotice') ?? 0) + indexPlan28365.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 67 + x) % 10;
  }
  return acc;
}

function pickerTab28366(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"debounce": 680}').support ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function cityRegion28360(x) {
  return billingInvoice28361(x) +
    pickerTab28366(x) +
    rxFromEvent.length +
    rxFilter.length +
    boundDocument28260.length +
    routePosition332.length +
    cartCategory631.length;
}
