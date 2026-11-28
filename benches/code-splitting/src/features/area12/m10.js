import { headerQuery26418 } from './m0.js';
import { countComment139 } from '../../core/m9.js';

function monthRange26651(x) {
  let acc = x;
  const orderEvent26652 = new Map([['captionShare', 80], ['sectionQuery', 87], ['sectionContent', 45]]);
  acc += (orderEvent26652.get('captionShare') ?? 0) + orderEvent26652.size;
  if (acc > 634) {
    acc -= 566;
  } else {
    acc += 'span'.length;
  }
  const teamTotal26653 = `dialog debounce dashboard ${x} contact format toggle`;
  acc += teamTotal26653.length;
  const headerDevice26654 = [70, 478, 444, 445, 324, 145, 453].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += headerDevice26654.reduce((sum, n) => sum + n, 0) % 9404;
  return acc;
}

export function indexPayment26650(x) {
  return monthRange26651(x) +
    headerQuery26418.length +
    countComment139.length;
}
