import { customerHeight18985 } from './part2.js';
import { fieldStep17647 } from '../../features/area7/m9.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { themeAmount17527 } from '../../features/area7/m3.js';
import { footerCategory1248 } from '../../common/0/m46.js';
import { layoutMargin119 } from '../../core/m7.js';

function balanceExport18995(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"token": 705}').quota ?? 5;
  } catch {
    acc -= 1;
  }
  const tableTask18996 = [416, 53, 266].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += tableTask18996.reduce((sum, n) => sum + n, 0) % 7380;
  const imageConfirm18997 = `shift cell height ${x} cluster filter popup`;
  acc += imageConfirm18997.length;
  const cacheRange18998 = { title: 'cursor profile handle toggle', month: 'delete', size: 44, enabled: false };
  acc += cacheRange18998.title.length + (cacheRange18998.enabled ? cacheRange18998.size : 7);
  const addressDebounce18999 = (x * 38 + 208) % 89;
  acc += addressDebounce18999 > 39 ? addressDebounce18999 - 42 : addressDebounce18999;
  return acc;
}

function optionLoader19000(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"source": 758}').slot ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 3801) {
    acc -= 858;
  } else {
    acc += 'header email city'.length;
  }
  if (acc > 1330) {
    acc -= 119;
  } else {
    acc += 'price ticket comment sheet'.length;
  }
  return acc;
}

export function dialogVendor18994(x) {
  return balanceExport18995(x) +
    optionLoader19000(x) +
    customerHeight18985.length +
    fieldStep17647.length +
    templateRow17466.length +
    themeAmount17527.length +
    footerCategory1248.length +
    layoutMargin119.length;
}
