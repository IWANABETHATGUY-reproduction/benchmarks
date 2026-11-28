import { cloneDeep as loCloneDeep, zip as loZip } from 'lodash-es';
import { confirmSlot53 } from '../../core/m3.js';
import { auditLimit0 } from '../../core/m0.js';
import { screenAnchor645 } from '../0/m2.js';

function seriesRequest2578(x) {
  let acc = x;
  if (acc > 522) {
    acc -= 288;
  } else {
    acc += 'lookup popup'.length;
  }
  switch (x % 4) {
    case 0: acc += 61; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  const progressCommit2579 = [341, 356, 32, 295, 61, 301, 301, 473].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += progressCommit2579.reduce((sum, n) => sum + n, 0) % 2004;
  if (acc > 2979) {
    acc -= 185;
  } else {
    acc += 'mode position size'.length;
  }
  const titleInvoice2580 = `token page queue branch ${x} marker shift`;
  acc += titleInvoice2580.length;
  const accountRegion2581 = (x * 58 + 139) % 321;
  acc += accountRegion2581 > 168 ? accountRegion2581 - 27 : accountRegion2581;
  const uploadItem2582 = [218, 370, 234, 17].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += uploadItem2582.reduce((sum, n) => sum + n, 0) % 926;
  const hoverSelect2583 = (x * 17 + 307) % 73;
  acc += hoverSelect2583 > 20 ? hoverSelect2583 - 29 : hoverSelect2583;
  try {
    acc += JSON.parse('{"active": 63}').border ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sizeEdge2584(x) {
  let acc = x;
  const periodNotice2585 = `button batch ${x} zone scope`;
  acc += periodNotice2585.length;
  const tabChannel2586 = { title: 'config stream model commit', preview: 'modal', size: 32, enabled: true };
  acc += tabChannel2586.title.length + (tabChannel2586.enabled ? tabChannel2586.size : 9);
  switch (x % 4) {
    case 0: acc += 87; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 101) >>> 0;
  }
  try {
    acc += JSON.parse('{"handle": 211}').total ?? 8;
  } catch {
    acc -= 1;
  }
  const orderCaption2587 = [137, 178, 121, 208, 187].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += orderCaption2587.reduce((sum, n) => sum + n, 0) % 3689;
  return acc;
}

function layoutScreen2588(x) {
  let acc = x;
  const pathStyle2589 = [216, 462, 36].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += pathStyle2589.reduce((sum, n) => sum + n, 0) % 5189;
  const reportTemplate2590 = [89, 344, 85, 325, 11, 198, 143].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += reportTemplate2590.reduce((sum, n) => sum + n, 0) % 5363;
  const metricShadow2591 = [94, 335, 233, 351, 321, 236].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += metricShadow2591.reduce((sum, n) => sum + n, 0) % 3150;
  const priceCustomer2592 = { title: 'merge page zone config range', banner: 'digest', size: 10, enabled: false };
  acc += priceCustomer2592.title.length + (priceCustomer2592.enabled ? priceCustomer2592.size : 7);
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  try {
    acc += JSON.parse('{"merge": 854}').channel ?? 1;
  } catch {
    acc -= 1;
  }
  const toggleLimit2593 = { title: 'error progress task', address: 'digest', size: 38, enabled: false };
  acc += toggleLimit2593.title.length + (toggleLimit2593.enabled ? toggleLimit2593.size : 2);
  return acc;
}

export function popupTooltip2577(x) {
  return seriesRequest2578(x) +
    sizeEdge2584(x) +
    layoutScreen2588(x) +
    loCloneDeep.length +
    loZip.length +
    confirmSlot53.length +
    auditLimit0.length +
    screenAnchor645.length;
}
