import { headerQuery26418 } from './m0.js';
import { customerFormat26487 } from './m5.js';
import { confirmSlot53 } from '../../core/m3.js';
import { bufferCustomer1958 } from '../../common/1/m94.js';

function contentDialog26757(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 30;
  }
  const trendError26758 = [492, 190, 220, 147, 189, 86, 262, 204].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += trendError26758.reduce((sum, n) => sum + n, 0) % 2517;
  const memberPath26759 = [318, 299, 441, 247, 91, 6].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += memberPath26759.reduce((sum, n) => sum + n, 0) % 5551;
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 20;
  }
  const cacheInput26760 = (x * 95 + 723) % 102;
  acc += cacheInput26760 > 9 ? cacheInput26760 - 46 : cacheInput26760;
  const confirmLabel26761 = `card ${x} thread`;
  acc += confirmLabel26761.length;
  return acc;
}

function selectDisplay26762(x) {
  let acc = x;
  const tooltipAmount26763 = [44, 191, 194, 50, 445].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += tooltipAmount26763.reduce((sum, n) => sum + n, 0) % 1786;
  return acc;
}

export function panelError26756(x) {
  return contentDialog26757(x) +
    selectDisplay26762(x) +
    headerQuery26418.length +
    customerFormat26487.length +
    confirmSlot53.length +
    bufferCustomer1958.length;
}
